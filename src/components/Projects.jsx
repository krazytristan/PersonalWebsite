import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Search, X, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { getStoredProjects } from "../data/projects";
import { ContentLoader, BentoProjectSkeletonGrid } from "./motion/ShimmerSkeletons";
import FeaturedProject from "./projects/FeaturedProject";
import ProjectCard from "./projects/ProjectCard";
import { MagneticButton } from "./MotionPrimitives";
import { sounds } from "../utils/audio";
import SectionWatermark from "./motion/SectionWatermark";

export default function Projects({ onOpen }) {
  const reduceMotion = useReducedMotion();
  const [projectList, setProjectList] = useState(() => getStoredProjects());
  const [selectedCategory, setSelectedCategory] = useState("All Projects");
  const [searchQuery, setSearchQuery] = useState("");
  const [isHydrating, setIsHydrating] = useState(true);

  useEffect(() => {
    const t = window.setTimeout(() => setIsHydrating(false), 200);
    const handleUpdate = () => setProjectList(getStoredProjects());
    window.addEventListener("projects-updated", handleUpdate);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("projects-updated", handleUpdate);
    };
  }, []);

  // Derive only categories supported by actual project records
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

  const handleToggleTech = (tech) => {
    const isSelected = searchQuery.trim().toLowerCase() === tech.toLowerCase();
    setSearchQuery(isSelected ? "" : tech);
  };

  const featured01 = filteredProjects[0];
  const featured02 = filteredProjects[1];
  const featured03 = filteredProjects[2];
  const remainingProjects = filteredProjects.slice(3);

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 lg:py-36 bg-transparent text-brand-text overflow-hidden border-t border-brand-border"
    >
      <SectionWatermark
        index="03"
        label="PROJECTS"
        sublabel="SELECTED ARCHITECTURE"
        direction="ltr"
      />

      {/* Subtle Ambient Background Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 left-[-10%] w-[560px] h-[560px] rounded-full blur-[170px]"
        style={{ background: "rgba(var(--brand-primary-rgb), 0.1)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* ================= 1. PROJECTS HERO INTRODUCTION ================= */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 sm:mb-20">
          <div className="max-w-3xl space-y-4">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              className="text-xs font-mono tracking-[0.22em] uppercase text-brand-primary"
            >
              03 / SELECTED WORK • 2024–2026
            </motion.div>

            <motion.h2
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.06 }}
              className="text-[clamp(2.5rem,6vw,4.75rem)] font-black tracking-[-0.035em] leading-[0.94] text-brand-text"
            >
              Things I&apos;ve{" "}
              <span className="gradient-brand editorial-cursive">Built.</span>
            </motion.h2>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.12 }}
              className="text-base sm:text-lg text-brand-muted leading-relaxed max-w-2xl"
            >
              A collection of digital experiences, systems, and solutions built through technology, creativity, and{" "}
              <span className="editorial-cursive text-brand-text">
                problem-solving.
              </span>
            </motion.p>
          </div>

          {/* Count + Search + Scroll Indicator */}
          <div className="flex flex-col items-start lg:items-end gap-4 shrink-0">
            <div className="flex items-center gap-4 text-xs font-mono text-brand-muted">
              <span>
                Total Systems:{" "}
                <strong className="text-brand-text tabular-nums">
                  {projectList.length}
                </strong>
              </span>
              <span className="hidden sm:inline-flex items-center gap-2 text-[10px] uppercase tracking-widest">
                <span>Scroll</span>
                <span className="w-6 h-px bg-brand-primary" />
              </span>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by stack or keyword..."
                aria-label="Filter projects"
                className="w-full pl-9 pr-8 py-2.5 rounded-full bg-brand-subtle border border-brand-border text-xs font-mono text-brand-text placeholder-brand-muted focus:outline-none focus:border-brand-primary transition"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear project search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted hover:text-brand-text"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* ================= 5. INTERACTIVE PROJECT FILTERS ================= */}
        <div className="mb-12 sm:mb-16 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-brand-border">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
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
                  className={`relative px-4 py-2 rounded-full text-xs font-mono whitespace-nowrap transition-colors shrink-0 ${
                    isSelected
                      ? "text-white font-semibold"
                      : "text-brand-muted hover:text-brand-text"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] -z-0 shadow-md"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          <div className="text-xs font-mono text-brand-muted tabular-nums">
            Showing{" "}
            <span className="text-brand-primary font-bold">
              {filteredProjects.length}
            </span>{" "}
            {filteredProjects.length === 1 ? "project" : "projects"}
          </div>
        </div>

        {/* ================= 2 & 4. EDITORIAL EXHIBITION SHOWCASE ================= */}
        <ContentLoader
          isLoading={isHydrating}
          skeleton={<BentoProjectSkeletonGrid count={4} />}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory + searchQuery}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
              className="space-y-12 sm:space-y-16"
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
                    className="text-brand-primary underline ml-1"
                  >
                    Reset filters
                  </button>
                </div>
              )}

              {/* Project 01: Right-Image Editorial Presentation */}
              {featured01 && (
                <FeaturedProject
                  project={featured01}
                  index={0}
                  variant="right-image"
                  searchQuery={searchQuery}
                  onToggleTech={handleToggleTech}
                  onOpenModal={onOpen}
                />
              )}

              {/* Project 02: Left-Image Editorial Presentation */}
              {featured02 && (
                <FeaturedProject
                  project={featured02}
                  index={1}
                  variant="left-image"
                  searchQuery={searchQuery}
                  onToggleTech={handleToggleTech}
                  onOpenModal={onOpen}
                />
              )}

              {/* Project 03: Full-Width Panoramic Showcase */}
              {featured03 && (
                <FeaturedProject
                  project={featured03}
                  index={2}
                  variant="full-width"
                  searchQuery={searchQuery}
                  onToggleTech={handleToggleTech}
                  onOpenModal={onOpen}
                />
              )}

              {/* Projects 04+: Asymmetric Two-Column Grid */}
              {remainingProjects.length > 0 && (
                <div className="grid md:grid-cols-2 gap-8">
                  {remainingProjects.map((project, idx) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      index={idx}
                      numberOffset={4}
                      searchQuery={searchQuery}
                      onToggleTech={handleToggleTech}
                      onOpenModal={onOpen}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </ContentLoader>

        {/* ================= 10. BOTTOM PROJECTS CTA ================= */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-20 sm:mt-24 relative p-8 sm:p-12 rounded-3xl bg-brand-card border border-brand-border overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -bottom-16 w-72 h-72 rounded-full blur-[110px]"
            style={{ background: "rgba(var(--brand-primary-rgb), 0.16)" }}
          />

          <div className="relative z-10 max-w-2xl space-y-2.5">
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-text">
              Have an idea? Let&apos;s build something meaningful.
            </h3>
            <p className="text-sm sm:text-base text-brand-muted">
              Interested in working together or exploring a project? Let&apos;s connect.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3.5 shrink-0">
            <MagneticButton
              href="#contact"
              onClick={() => sounds.playClick()}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand-text text-brand-bg hover:bg-brand-primary hover:text-brand-onPrimary font-mono font-bold text-xs uppercase tracking-wider transition-colors shadow-lg"
            >
              <span>Contact Me</span>
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>

            <a
              href="https://github.com/krazytristan"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sounds.playClick()}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-brand-border bg-brand-subtle hover:border-brand-primary text-xs font-mono font-semibold text-brand-text transition"
            >
              <FaGithub className="w-4 h-4" />
              <span>GitHub</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
