import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Search, X, ArrowUpRight, Layers, Grid3X3 } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { getStoredProjects } from "../data/projects";
import {
  ContentLoader,
  BentoProjectSkeletonGrid,
} from "./motion/ShimmerSkeletons";
import FeaturedProject from "./projects/FeaturedProject";
import ProjectCard from "./projects/ProjectCard";
import { KineticRule, MagneticButton } from "./MotionPrimitives";
import { sounds } from "../utils/audio";
import SectionWatermark from "./motion/SectionWatermark";

const FEATURED_VARIANTS = ["image-left", "image-right", "panoramic"];

/**
 * Computes responsive asymmetric column spans on the 3-column desktop grid
 * so rows stay balanced across any number of gallery items without orphan gaps.
 */
function getGalleryCardConfig(idx, total) {
  if (total === 1) {
    return {
      spanClass: "md:col-span-2 lg:col-span-3",
      layoutVariant: "wide",
    };
  }

  if (total === 2) {
    return idx === 0
      ? { spanClass: "md:col-span-1 lg:col-span-2", layoutVariant: "wide" }
      : { spanClass: "md:col-span-1 lg:col-span-1", layoutVariant: "medium" };
  }

  const slot = idx % 4;
  const isTrailingSingle = idx === total - 1 && total % 2 === 1 && slot === 0;
  if (isTrailingSingle) {
    return {
      spanClass: "md:col-span-2 lg:col-span-3",
      layoutVariant: "wide",
    };
  }

  if (slot === 0 || slot === 3) {
    return { spanClass: "md:col-span-2 lg:col-span-2", layoutVariant: "wide" };
  }

  return { spanClass: "md:col-span-1 lg:col-span-1", layoutVariant: "medium" };
}

export default function Projects({ onOpen }) {
  const reduceMotion = useReducedMotion();
  const [projectList, setProjectList] = useState(() => getStoredProjects());
  const [selectedCategory, setSelectedCategory] = useState("All Projects");
  const [searchQuery, setSearchQuery] = useState("");
  const [showFullGallery, setShowFullGallery] = useState(false);
  const [isHydrating, setIsHydrating] = useState(true);

  useEffect(() => {
    const t = window.setTimeout(() => setIsHydrating(false), 160);
    const handleUpdate = () => setProjectList(getStoredProjects());
    window.addEventListener("projects-updated", handleUpdate);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("projects-updated", handleUpdate);
    };
  }, []);

  // Derive categories dynamically from actual dataset with project counts
  const categories = useMemo(() => {
    const counts = new Map();
    projectList.forEach((p) => {
      if (p.category) {
        counts.set(p.category, (counts.get(p.category) || 0) + 1);
      }
    });
    return [
      { label: "All Projects", count: projectList.length },
      ...Array.from(counts.entries()).map(([label, count]) => ({
        label,
        count,
      })),
    ];
  }, [projectList]);

  const orderedProjects = useMemo(() => {
    return [...projectList].sort(
      (a, b) => (a.order ?? 999) - (b.order ?? 999)
    );
  }, [projectList]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orderedProjects.filter((p) => {
      const matchCat =
        selectedCategory === "All Projects" || p.category === selectedCategory;
      const matchSearch =
        !q ||
        p.title?.toLowerCase().includes(q) ||
        p.shortTitle?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q) ||
        p.badge?.toLowerCase().includes(q) ||
        p.desc?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.stack?.some((s) => s.toLowerCase().includes(q)) ||
        p.tags?.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [selectedCategory, searchQuery, orderedProjects]);

  const featuredProjects = useMemo(() => {
    return filteredProjects
      .filter((p) => p.featured !== false)
      .slice(0, 3);
  }, [filteredProjects]);

  const galleryProjects = useMemo(() => {
    if (showFullGallery) return filteredProjects;
    const featuredIds = new Set(featuredProjects.map((p) => p.id));
    return filteredProjects.filter((p) => !featuredIds.has(p.id));
  }, [filteredProjects, featuredProjects, showFullGallery]);

  const handleToggleTech = (tech) => {
    const isSelected = searchQuery.trim().toLowerCase() === tech.toLowerCase();
    setSearchQuery(isSelected ? "" : tech);
  };

  const resetFilters = () => {
    sounds.playClick();
    setSelectedCategory("All Projects");
    setSearchQuery("");
  };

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

      {/* Subtle Monochrome Radial Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px]"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 15% 15%, rgba(var(--brand-primary-rgb), 0.055) 0%, rgba(var(--brand-accent-rgb), 0.02) 45%, transparent 75%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* ================= 1. EDITORIAL AGENCY HERO INTRO ================= */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 sm:mb-18">
          <div className="max-w-3xl space-y-5">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0.15, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.06 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 text-xs font-mono tracking-[0.24em] uppercase text-brand-primary"
            >
              <KineticRule className="w-8 bg-brand-muted" />
              <span>SELECTED WORKS / 2026</span>
            </motion.div>

            <motion.h2
              initial={reduceMotion ? false : { opacity: 0.15, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.06 }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="text-[clamp(2.5rem,6vw,4.9rem)] font-black tracking-[-0.04em] leading-[0.94] text-brand-text"
            >
              Building Digital{" "}
              <span className="gradient-brand editorial-cursive">
                Experiences.
              </span>
            </motion.h2>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0.15, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.06 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-brand-secondaryText leading-relaxed max-w-2xl"
            >
              A collection of software systems, digital products, web
              applications, and technology solutions designed to solve
              real-world{" "}
              <span className="editorial-cursive text-brand-text">problems.</span>
            </motion.p>
          </div>

          {/* Total Counter + Search Input */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0.15, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.06 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex flex-col items-start lg:items-end gap-4 shrink-0"
          >
            <div className="flex items-center gap-4 text-xs font-mono text-brand-muted">
              <span>
                Total Systems:{" "}
                <strong className="text-brand-text tabular-nums">
                  {String(projectList.length).padStart(2, "0")}
                </strong>
              </span>
              <span className="w-8 h-px bg-brand-border hidden sm:inline-block" />
              <span className="hidden sm:inline text-[10px] uppercase tracking-[0.22em] text-brand-muted">
                Studio Index
              </span>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title, stack, keyword..."
                aria-label="Search projects"
                className="w-full pl-9 pr-9 py-2.5 rounded-full glass-subtle text-xs font-mono text-brand-text placeholder-brand-muted focus:outline-none focus:border-brand-primary/50 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear project search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted hover:text-brand-text transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </motion.div>
        </div>

        {/* ================= 2. INTERACTIVE FILTER STRIP ================= */}
        <div className="mb-14 sm:mb-18 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-brand-border">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map(({ label, count }) => {
              const isSelected = selectedCategory === label;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    sounds.playClick();
                    setSelectedCategory(label);
                  }}
                  className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono whitespace-nowrap transition-colors shrink-0 border focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/60 ${
                    isSelected
                      ? "text-brand-onPrimary font-bold border-transparent"
                      : "text-brand-secondaryText glass-subtle hover:text-brand-text hover:border-brand-primary/35"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-brand-primary -z-0 shadow-md"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                  <span
                    className={`relative z-10 text-[10px] tabular-nums ${
                      isSelected ? "opacity-75" : "text-brand-muted"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 text-xs font-mono text-brand-muted tabular-nums">
            <span>
              Showing{" "}
              <strong className="text-brand-text">{filteredProjects.length}</strong>{" "}
              of{" "}
              <strong className="text-brand-secondaryText">{projectList.length}</strong>{" "}
              {projectList.length === 1 ? "project" : "projects"}
            </span>

            {(selectedCategory !== "All Projects" || searchQuery) && (
              <button
                type="button"
                onClick={resetFilters}
                className="px-3 py-1 rounded-full glass-subtle hover:border-brand-primary/40 text-[11px] text-brand-secondaryText hover:text-brand-text transition-colors"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* ================= 3. SHOWCASE & GALLERY BODY ================= */}
        <ContentLoader
          isLoading={isHydrating}
          skeleton={<BentoProjectSkeletonGrid count={4} />}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedCategory}::${searchQuery}::${showFullGallery}`}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
              className="space-y-16 sm:space-y-24"
            >
              {filteredProjects.length === 0 ? (
                <div className="py-16 px-6 text-center rounded-3xl glass-card space-y-4">
                  <p className="text-sm font-mono text-brand-secondaryText">
                    No projects match{" "}
                    {searchQuery ? (
                      <span className="text-brand-text">
                        &ldquo;{searchQuery}&rdquo;
                      </span>
                    ) : (
                      "the current category filter"
                    )}
                    .
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="btn-mono-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono font-bold uppercase tracking-[0.14em]"
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                <>
                  {/* ---------- 01 — FEATURED CASE STUDIES ---------- */}
                  {featuredProjects.length > 0 && (
                    <div className="space-y-10 sm:space-y-12">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.22em] text-brand-secondaryText">
                          <Layers className="w-3.5 h-3.5 text-brand-primary" />
                          <span>01 — Featured Case Studies</span>
                        </div>
                        <span className="text-[11px] font-mono text-brand-muted">
                          {String(featuredProjects.length).padStart(2, "0")}{" "}
                          Flagship Deployments
                        </span>
                      </div>

                      <div className="space-y-10 sm:space-y-14">
                        {featuredProjects.map((project, idx) => (
                          <FeaturedProject
                            key={project.id}
                            project={project}
                            index={idx}
                            variant={
                              FEATURED_VARIANTS[idx % FEATURED_VARIANTS.length]
                            }
                            searchQuery={searchQuery}
                            onToggleTech={handleToggleTech}
                            onOpenModal={onOpen}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* ---------- 02 — COMPLETE PROJECT GALLERY ---------- */}
                  {galleryProjects.length > 0 && (
                    <div className="space-y-8 sm:space-y-10 pt-4">
                      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-brand-border">
                        <div className="space-y-2">
                          <div className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.22em] text-brand-muted">
                            <Grid3X3 className="w-3.5 h-3.5 text-brand-primary" />
                            <span>02 — Complete Project Collection</span>
                          </div>
                          <h3 className="text-2xl sm:text-4xl font-black tracking-[-0.03em] text-brand-text">
                            More Things I&apos;ve{" "}
                            <span className="gradient-brand editorial-cursive">
                              Built.
                            </span>
                          </h3>
                        </div>

                        {featuredProjects.length > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              sounds.playClick();
                              setShowFullGallery((v) => !v);
                            }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-subtle hover:border-brand-primary/40 text-xs font-mono text-brand-secondaryText hover:text-brand-text transition-colors w-fit shrink-0"
                          >
                            <span>
                              {showFullGallery
                                ? "Show Additional Systems Only"
                                : `View Full Archive (${filteredProjects.length})`}
                            </span>
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
                        {galleryProjects.map((project, idx) => {
                          const { spanClass, layoutVariant } =
                            getGalleryCardConfig(
                              idx,
                              galleryProjects.length
                            );
                          const numberOffset = showFullGallery
                            ? 1
                            : featuredProjects.length + 1;

                          return (
                            <ProjectCard
                              key={project.id}
                              project={project}
                              index={idx}
                              numberOffset={numberOffset}
                              layoutVariant={layoutVariant}
                              spanClass={spanClass}
                              searchQuery={searchQuery}
                              onToggleTech={handleToggleTech}
                              onOpenModal={onOpen}
                            />
                          );
                        })}
                      </div>
                    </div>
                  )}
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </ContentLoader>

        {/* ================= 4. BOTTOM STUDIO CTA ================= */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0.15, y: 18, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.06 }}
          transition={{ duration: 0.5 }}
          className="mt-20 sm:mt-24 relative p-8 sm:p-12 rounded-3xl glass-card overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -bottom-16 w-72 h-72 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(var(--brand-primary-rgb), 0.08) 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10 max-w-2xl space-y-2.5">
            <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-brand-muted">
              Engineering Collaboration
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-text">
              Have an idea? Let&apos;s engineer something{" "}
              <span className="gradient-brand editorial-cursive">
                meaningful.
              </span>
            </h3>
            <p className="text-sm sm:text-base text-brand-secondaryText">
              Interested in working together or discussing system architecture?
              Let&apos;s connect.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3.5 shrink-0">
            <MagneticButton
              href="#contact"
              sheen
              onClick={() => sounds.playClick()}
              className="btn-mono-primary inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-mono font-bold text-xs uppercase tracking-[0.14em] shadow-lg"
            >
              <span>Contact Me</span>
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>

            <a
              href="https://github.com/krazytristan"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sounds.playClick()}
              className="btn-mono-secondary inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-mono font-semibold"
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
