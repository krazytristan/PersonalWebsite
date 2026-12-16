import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Server,
  CheckCircle2,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ExternalLink,
  Layers,
  Code2,
  Target,
  Lightbulb,
  AlertTriangle,
  Clock,
  Award,
  Maximize2,
} from "lucide-react";
import ImageLightbox from "../components/ui/ImageLightbox";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import CommandPalette from "../components/CommandPalette";
import Modal from "../components/ui/Modal";
import ResumeViewer from "../components/ResumeViewer";
import CursiveLastWord from "../components/ui/CursiveLastWord";
import { ImageReveal } from "../components/MotionPrimitives";
import SectionWatermark from "../components/motion/SectionWatermark";
import { getStoredProjects } from "../data/projects";
import { sounds } from "../utils/audio";

const DARK_MONO_VARS = {
  "--brand-primary": "#FFFFFF",
  "--brand-primary-rgb": "255, 255, 255",
  "--brand-on-primary": "#090909",
  "--brand-accent": "#A3A3A3",
  "--brand-accent-rgb": "163, 163, 163",
  "--brand-cyan": "#D4D4D4",
  "--brand-bg": "#090909",
  "--brand-bg-rgb": "9, 9, 9",
  "--brand-surface": "#111111",
  "--brand-card": "#1E1E1E",
  "--brand-text": "#FFFFFF",
  "--brand-text-secondary": "#B3B3B3",
  "--brand-muted": "#858585",
  "--brand-border": "rgba(255, 255, 255, 0.12)",
  "--brand-subtle": "#171717",
};

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const reduceMotion = useReducedMotion();
  const [resumeOpen, setResumeOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [allProjects, setAllProjects] = useState(() => getStoredProjects());

  useEffect(() => {
    setActiveImageIdx(0);
  }, [slug]);

  useEffect(() => {
    const onUpdate = () => setAllProjects(getStoredProjects());
    window.addEventListener("projects-updated", onUpdate);
    return () => window.removeEventListener("projects-updated", onUpdate);
  }, []);

  const currentIndex = allProjects.findIndex(
    (p) => p.slug === slug || p.id === slug
  );
  const project =
    currentIndex >= 0 ? allProjects[currentIndex] : allProjects[0];
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : null;

  if (!project) return null;

  const projectNum = String(
    (currentIndex >= 0 ? currentIndex : 0) + 1
  ).padStart(2, "0");

  const tocItems = [
    { id: "overview", label: "01. System Overview" },
    ...(project.problemStatement || project.proposedSolution || project.objectives
      ? [{ id: "problem-solution", label: "02. Problem & Solution" }]
      : []),
    ...(project.highlights
      ? [{ id: "highlights", label: "03. Key Features" }]
      : []),
    ...(project.architecture || project.timeline
      ? [{ id: "architecture", label: "04. Architecture & Workflow" }]
      : []),
    ...(project.stack
      ? [{ id: "stack", label: "05. Technology Stack" }]
      : []),
    ...(project.metrics || project.outcomes
      ? [{ id: "outcomes", label: "06. Outcomes & Metrics" }]
      : []),
  ];

  const rawGallery =
    Array.isArray(project.gallery) && project.gallery.length > 0
      ? project.gallery
      : [project.heroImage || project.image].filter(Boolean);
  const galleryImages = Array.from(new Set(rawGallery.filter(Boolean)));
  const activeImage =
    galleryImages[activeImageIdx] || project.heroImage || project.image;
  const liveLink = project.liveUrl || project.demo;
  const githubLink = project.github || project.repoUrl;

  const goPrevImage = () => {
    if (galleryImages.length <= 1) return;
    sounds.playClick();
    setActiveImageIdx(
      (prev) => (prev - 1 + galleryImages.length) % galleryImages.length
    );
  };

  const goNextImage = () => {
    if (galleryImages.length <= 1) return;
    sounds.playClick();
    setActiveImageIdx((prev) => (prev + 1) % galleryImages.length);
  };

  return (
    <div
      data-theme="dark"
      style={DARK_MONO_VARS}
      className="dark relative min-h-screen bg-transparent text-white overflow-x-clip flex flex-col"
    >
      <SEO
        title={`${project.title} — Case Study | Tristan Jorge Cuartero`}
        description={project.desc || project.description}
      />

      <Navbar
        onResume={() => setResumeOpen(true)}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main className="relative z-10 pt-24 sm:pt-32 pb-24 flex-1">
        <SectionWatermark
          index={projectNum}
          label="CASE STUDY"
          sublabel={project.category || "ARCHITECTURE"}
          direction="ltr"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Breadcrumb & Index */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/#projects"
              onClick={() => sounds.playClick()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#171717] border border-white/[0.12] text-xs font-mono text-[#B3B3B3] hover:text-white hover:border-white/35 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Projects</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className="px-3 py-1 rounded-full bg-[#1E1E1E] border border-white/[0.12] text-[#D4D4D4]">
                CASE STUDY {projectNum}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#111111] border border-white/[0.10] text-[#A3A3A3]">
                {project.category} • {project.duration || project.year}
              </span>
            </div>
          </div>

          {/* Editorial Title Header */}
          <motion.header
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-10 sm:mb-12 space-y-5"
          >
            <h1 className="text-[clamp(2.15rem,5vw,4.1rem)] font-black tracking-[-0.035em] leading-[1.02] text-white">
              <CursiveLastWord text={project.title} />
            </h1>

            <p className="text-base sm:text-xl text-[#B3B3B3] leading-relaxed max-w-3xl">
              <CursiveLastWord
                text={project.description || project.desc}
                className="text-white"
              />
            </p>

            {/* Quick Agency Metadata Strip + External Action Links */}
            <div className="pt-4 border-t border-white/[0.12] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono">
                {project.role && (
                  <div>
                    <span className="text-[#858585]">Role: </span>
                    <span className="text-white font-semibold">
                      {project.role}
                    </span>
                  </div>
                )}
                {project.badge && (
                  <div>
                    <span className="text-[#858585]">Classification: </span>
                    <span className="text-[#D4D4D4]">{project.badge}</span>
                  </div>
                )}
                <div>
                  <span className="text-[#858585]">Timeline: </span>
                  <span className="text-[#D4D4D4]">
                    {project.duration || project.year}
                  </span>
                </div>
              </div>

              {(liveLink || githubLink) && (
                <div className="flex flex-wrap items-center gap-2.5">
                  {liveLink && (
                    <a
                      href={liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#090909] hover:bg-[#D4D4D4] text-xs font-mono font-bold uppercase tracking-wider transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live Preview</span>
                    </a>
                  )}
                  {githubLink && (
                    <a
                      href={githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#171717] border border-white/[0.14] hover:border-white/35 text-xs font-mono font-semibold text-white transition-colors"
                    >
                      <Code2 className="w-3.5 h-3.5 text-[#A3A3A3]" />
                      <span>Source Code</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.header>

          {/* Hero Showcase Frame & Interactive Multi-Image Gallery */}
          <div className="mb-14 rounded-3xl overflow-hidden bg-[#111111]/80 backdrop-blur-md border border-white/[0.12] shadow-[0_30px_90px_-30px_rgba(0,0,0,0.9)]">
            {/* Monochrome Top Studio Rail */}
            <div className="px-4 sm:px-6 py-3 bg-[#171717] border-b border-white/[0.10] flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
              </div>
              <span className="px-3 py-0.5 rounded-full bg-[#090909] border border-white/[0.10] text-[11px] font-mono text-[#858585] truncate">
                case-study://{project.slug || project.id}
              </span>
              <span className="text-[11px] font-mono font-bold text-[#D4D4D4] tabular-nums">
                {String(activeImageIdx + 1).padStart(2, "0")} /{" "}
                {String(galleryImages.length).padStart(2, "0")}
              </span>
            </div>

            {/* Large Visual Preview — original colors preserved */}
            <ImageReveal className="relative aspect-[16/9] sm:aspect-[21/9] bg-[#090909] overflow-hidden group">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  src={activeImage}
                  alt={project.imageAlt || project.title}
                  onClick={() => setLightboxOpen(true)}
                  initial={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0.45, scale: 1.02 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.45 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full object-cover cursor-zoom-in"
                />
              </AnimatePresence>

              {galleryImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrevImage}
                    aria-label="Previous screenshot"
                    className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#090909]/80 backdrop-blur-md border border-white/[0.16] text-white hover:bg-[#252525] hover:border-white/40 flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNextImage}
                    aria-label="Next screenshot"
                    className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#090909]/80 backdrop-blur-md border border-white/[0.16] text-white hover:bg-[#252525] hover:border-white/40 flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Open fullscreen image gallery"
                className="absolute top-3.5 right-3.5 z-20 px-3.5 py-1.5 rounded-full bg-[#090909]/85 backdrop-blur-md border border-white/[0.16] text-[11px] font-mono text-white hover:border-white/45 flex items-center gap-1.5 transition-colors"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Lightbox</span>
              </button>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/65 via-transparent to-transparent" />
            </ImageReveal>

            {/* Gallery Thumbnail Switcher */}
            {galleryImages.length > 1 && (
              <div className="px-4 sm:px-6 py-3.5 bg-[#171717] border-t border-white/[0.10] flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 overflow-x-auto">
                  <span className="text-[11px] font-mono text-[#858585] uppercase tracking-wider shrink-0 mr-1">
                    Gallery:
                  </span>
                  {galleryImages.map((imgSrc, idx) => (
                    <button
                      key={`${imgSrc}-${idx}`}
                      type="button"
                      onClick={() => {
                        sounds.playClick();
                        setActiveImageIdx(idx);
                      }}
                      className={`w-20 h-11 rounded-lg overflow-hidden border transition-all shrink-0 ${
                        activeImageIdx === idx
                          ? "border-white ring-2 ring-white/30 opacity-100"
                          : "border-white/[0.12] opacity-55 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={imgSrc}
                        alt={`${project.title} screenshot ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>

                <span className="hidden sm:inline text-[11px] font-mono text-[#858585] shrink-0">
                  Click image to enlarge
                </span>
              </div>
            )}
          </div>

          {/* Split Case Study Content: Sticky TOC (Left 4) + Technical Narrative (Right 8) */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <div className="p-6 rounded-2xl bg-[#111111]/78 backdrop-blur-md border border-white/[0.12] space-y-5">
                <div className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#D4D4D4] flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-[#A3A3A3]" />
                  <span>Case Study Index</span>
                </div>

                <nav className="space-y-1" aria-label="Case study sections">
                  {tocItems.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="block px-3 py-2 rounded-xl text-xs font-mono text-[#858585] hover:text-white hover:bg-[#1E1E1E] transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>

                {Array.isArray(project.tags) && project.tags.length > 0 && (
                  <div className="pt-4 border-t border-white/[0.10] space-y-2">
                    <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#858585]">
                      Disciplines
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-full bg-[#1E1E1E] border border-white/[0.10] text-[10px] font-mono text-[#B3B3B3]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {(liveLink || githubLink) && (
                  <div className="pt-4 border-t border-white/[0.10] flex flex-col gap-2">
                    {liveLink && (
                      <a
                        href={liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-white text-[#090909] hover:bg-[#D4D4D4] text-xs font-mono font-bold uppercase tracking-wider transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Preview</span>
                      </a>
                    )}
                    {githubLink && (
                      <a
                        href={githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#171717] border border-white/[0.14] hover:border-white/35 text-xs font-mono font-semibold text-white transition-colors"
                      >
                        <Code2 className="w-3.5 h-3.5 text-[#A3A3A3]" />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </aside>

            <div className="lg:col-span-8 space-y-12">
              {/* 01. Overview */}
              <section id="overview" className="scroll-mt-28 space-y-3">
                <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#858585]">
                  01 / Overview
                </div>
                <div className="p-6 sm:p-7 rounded-2xl bg-[#111111] border border-white/[0.12] text-sm sm:text-base text-[#B3B3B3] leading-relaxed">
                  {project.description || project.desc}
                </div>
              </section>

              {/* 02. Problem, Purpose & Solution */}
              {(project.problemStatement ||
                project.proposedSolution ||
                project.objectives) && (
                <section
                  id="problem-solution"
                  className="scroll-mt-28 space-y-4"
                >
                  <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#858585]">
                    02 / Problem &amp; Solution
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {project.problemStatement && (
                      <div className="p-5 sm:p-6 rounded-2xl bg-[#171717] border border-white/[0.12] space-y-2.5">
                        <div className="text-xs font-mono uppercase font-bold text-[#D4D4D4] flex items-center gap-2">
                          <AlertTriangle className="w-3.5 h-3.5 text-[#A3A3A3]" />
                          <span>Problem &amp; Purpose</span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#B3B3B3] leading-relaxed">
                          {project.problemStatement}
                        </p>
                      </div>
                    )}

                    {project.proposedSolution && (
                      <div className="p-5 sm:p-6 rounded-2xl bg-[#1E1E1E] border border-white/[0.12] space-y-2.5">
                        <div className="text-xs font-mono uppercase font-bold text-white flex items-center gap-2">
                          <Lightbulb className="w-3.5 h-3.5 text-[#D4D4D4]" />
                          <span>Implemented Solution</span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#B3B3B3] leading-relaxed">
                          {project.proposedSolution}
                        </p>
                      </div>
                    )}
                  </div>

                  {Array.isArray(project.objectives) &&
                    project.objectives.length > 0 && (
                      <div className="p-5 sm:p-6 rounded-2xl bg-[#111111] border border-white/[0.12] space-y-3">
                        <div className="text-xs font-mono uppercase font-bold text-[#D4D4D4] flex items-center gap-2">
                          <Target className="w-3.5 h-3.5 text-[#A3A3A3]" />
                          <span>Core Objectives</span>
                        </div>
                        <ul className="grid sm:grid-cols-3 gap-4">
                          {project.objectives.map((obj, idx) => (
                            <li
                              key={idx}
                              className="text-xs sm:text-sm text-[#B3B3B3] leading-relaxed flex items-start gap-2.5"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-white/70 mt-2 shrink-0" />
                              <span>{obj}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                </section>
              )}

              {/* 03. Key Features */}
              {project.highlights && (
                <section id="highlights" className="scroll-mt-28 space-y-4">
                  <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#858585]">
                    03 / Key Features
                  </div>
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#D4D4D4]" />
                    <span>Engineering Highlights</span>
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-3.5">
                    {project.highlights.map((h, i) => (
                      <div
                        key={i}
                        className="p-4 rounded-2xl bg-[#171717] border border-white/[0.12] flex items-start gap-3"
                      >
                        <Sparkles className="w-4 h-4 text-[#A3A3A3] mt-0.5 shrink-0" />
                        <span className="text-xs sm:text-sm text-[#B3B3B3] leading-relaxed">
                          {h}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 04. Architecture & Workflow */}
              {(project.architecture || project.timeline) && (
                <section id="architecture" className="scroll-mt-28 space-y-6">
                  <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#858585]">
                    04 / System Architecture &amp; Workflow
                  </div>

                  {project.architecture && (
                    <div className="space-y-3">
                      <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Server className="w-4 h-4 text-[#A3A3A3]" />
                        <span>Architecture Blueprint</span>
                      </h2>
                      <div className="grid sm:grid-cols-2 gap-4">
                        {Object.entries(project.architecture).map(
                          ([layer, spec]) => (
                            <div
                              key={layer}
                              className="p-5 rounded-2xl bg-[#1E1E1E] border border-white/[0.12]"
                            >
                              <div className="text-xs font-mono uppercase font-bold text-white mb-1.5">
                                {layer} Layer
                              </div>
                              <div className="text-xs sm:text-sm text-[#B3B3B3] leading-relaxed">
                                {spec}
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  )}

                  {Array.isArray(project.timeline) &&
                    project.timeline.length > 0 && (
                      <div className="p-5 sm:p-6 rounded-2xl bg-[#111111] border border-white/[0.12] space-y-4">
                        <div className="text-xs font-mono uppercase font-bold text-[#D4D4D4] flex items-center gap-2">
                          <Clock className="w-3.5 h-3.5 text-[#A3A3A3]" />
                          <span>Execution Phases</span>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4">
                          {project.timeline.map((step, i) => (
                            <div
                              key={i}
                              className="p-4 rounded-xl bg-[#171717] border border-white/[0.08] space-y-1"
                            >
                              <div className="text-xs font-mono font-bold text-white">
                                {String(i + 1).padStart(2, "0")}. {step.title}
                              </div>
                              <div className="text-xs text-[#858585] leading-relaxed">
                                {step.note}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                </section>
              )}

              {/* 05. Tech Stack */}
              {project.stack && (
                <section id="stack" className="scroll-mt-28 space-y-4">
                  <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#858585]">
                    05 / Technology Stack
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 rounded-xl text-xs font-mono font-medium bg-[#1E1E1E] border border-white/[0.12] text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {/* 06. Verified Outcomes & Metrics */}
              {(project.metrics || project.outcomes) && (
                <section id="outcomes" className="scroll-mt-28 space-y-5">
                  <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#858585]">
                    06 / Outcomes &amp; Telemetry
                  </div>

                  {project.metrics && (
                    <div className="space-y-3">
                      <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <BarChart3 className="w-4 h-4 text-[#A3A3A3]" />
                        <span>Recorded Metrics</span>
                      </h2>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                        {Object.entries(project.metrics).map(([key, val]) => (
                          <div
                            key={key}
                            className="p-4 text-center rounded-2xl bg-[#171717] border border-white/[0.12]"
                          >
                            <div className="text-lg sm:text-xl font-black font-mono text-white">
                              {val}
                            </div>
                            <div className="text-[11px] font-mono uppercase text-[#858585] mt-1">
                              {key}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {Array.isArray(project.outcomes) &&
                    project.outcomes.length > 0 && (
                      <div className="p-5 sm:p-6 rounded-2xl bg-[#1E1E1E] border border-white/[0.12] space-y-3">
                        <div className="text-xs font-mono uppercase font-bold text-white flex items-center gap-2">
                          <Award className="w-3.5 h-3.5 text-[#D4D4D4]" />
                          <span>Delivered Results</span>
                        </div>
                        <ul className="space-y-2.5">
                          {project.outcomes.map((out, i) => (
                            <li
                              key={i}
                              className="text-xs sm:text-sm text-[#B3B3B3] leading-relaxed flex items-start gap-2.5"
                            >
                              <CheckCircle2 className="w-4 h-4 text-white mt-0.5 shrink-0" />
                              <span>{out}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                </section>
              )}

              {/* Previous / Next Case Study Switcher */}
              {(prevProject || nextProject) && (
                <div className="pt-8 border-t border-white/[0.12] grid sm:grid-cols-2 gap-4">
                  {prevProject ? (
                    <Link
                      to={`/projects/${prevProject.slug || prevProject.id}`}
                      onClick={() => sounds.playClick()}
                      className="p-5 rounded-2xl bg-[#111111] border border-white/[0.12] hover:border-white/35 transition-colors flex items-center gap-3.5 group"
                    >
                      <ChevronLeft className="w-5 h-5 text-[#A3A3A3] group-hover:text-white group-hover:-translate-x-1 transition-all shrink-0" />
                      <div className="min-w-0">
                        <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#858585]">
                          Previous Case Study
                        </div>
                        <div className="text-sm font-bold text-white truncate mt-0.5">
                          {prevProject.title}
                        </div>
                      </div>
                    </Link>
                  ) : (
                    <div />
                  )}

                  {nextProject ? (
                    <Link
                      to={`/projects/${nextProject.slug || nextProject.id}`}
                      onClick={() => sounds.playClick()}
                      className="p-5 rounded-2xl bg-[#111111] border border-white/[0.12] hover:border-white/35 transition-colors flex items-center justify-end gap-3.5 text-right group"
                    >
                      <div className="min-w-0">
                        <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#858585]">
                          Next Case Study
                        </div>
                        <div className="text-sm font-bold text-white truncate mt-0.5">
                          {nextProject.title}
                        </div>
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-[#A3A3A3] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                    </Link>
                  ) : (
                    <div />
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onResume={() => setResumeOpen(true)}
      />

      <Modal open={resumeOpen} onClose={() => setResumeOpen(false)}>
        <ResumeViewer />
      </Modal>

      <ImageLightbox
        open={lightboxOpen}
        images={galleryImages}
        activeIndex={activeImageIdx}
        onChangeIndex={setActiveImageIdx}
        onClose={() => setLightboxOpen(false)}
        title={project.title}
      />
    </div>
  );
}
