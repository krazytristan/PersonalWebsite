import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Server,
  CheckCircle2,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Target,
  Lightbulb,
  AlertTriangle,
  Clock,
  Award,
  ExternalLink,
  Code2,
  Maximize2,
} from "lucide-react";
import { getStoredProjects } from "../data/projects";
import { sounds } from "../utils/audio";
import ImageLightbox from "./ui/ImageLightbox";

export default function ProjectModal({ project, onClose, onSelectProject }) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [project?.id]);

  if (!project) return null;

  const allProjects = getStoredProjects();
  const currentIndex = allProjects.findIndex(
    (p) => p.id === project.id || p.slug === project.slug
  );
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : null;

  const galleryImages =
    Array.isArray(project.gallery) && project.gallery.length > 0
      ? project.gallery
      : [project.image].filter(Boolean);

  const activeImage = galleryImages[activeImageIdx] || project.image;
  const liveLink = project.liveUrl || project.demo;
  const githubLink = project.github || project.repoUrl;

  return (
    <div className="flex flex-col space-y-6">
      {/* Visual Header Image + Interactive Gallery Switcher */}
      <div className="space-y-3">
        <div className="relative rounded-2xl overflow-hidden aspect-[16/8] bg-brand-surface border border-brand-border group">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeImage}
              src={activeImage}
              alt={project.title}
              onClick={() => setLightboxOpen(true)}
              initial={{ opacity: 0.4, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.4 }}
              transition={{ duration: 0.28 }}
              className="w-full h-full object-cover cursor-zoom-in"
            />
          </AnimatePresence>
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Open fullscreen gallery"
            className="absolute top-3 right-3 z-20 px-2.5 py-1.5 rounded-lg bg-black/65 backdrop-blur-md border border-white/15 text-[11px] font-mono text-white hover:border-brand-primary flex items-center gap-1.5 transition"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Expand</span>
          </button>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent pointer-events-none" />

          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-2 text-white">
            <div>
              <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-brand-primary text-brand-onPrimary shadow">
                {project.badge}
              </span>
              <div className="text-xs font-mono text-slate-300 mt-1.5 flex flex-wrap items-center gap-2">
                <span>{project.duration || project.year}</span>
                <span>•</span>
                <span>{project.role}</span>
              </div>
            </div>

            {(liveLink || githubLink) && (
              <div className="flex items-center gap-2">
                {liveLink && (
                  <a
                    href={liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live Demo</span>
                  </a>
                )}
                {githubLink && (
                  <a
                    href={githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900/90 border border-white/15 text-brand-text hover:border-white/30 text-xs font-semibold transition"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Gallery Thumbnails */}
        {galleryImages.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {galleryImages.map((imgSrc, idx) => (
              <button
                key={`${imgSrc}-${idx}`}
                type="button"
                onClick={() => {
                  sounds.playClick();
                  setActiveImageIdx(idx);
                }}
                className={`relative w-20 h-12 rounded-lg overflow-hidden border transition shrink-0 ${
                  activeImageIdx === idx
                    ? "border-brand-primary ring-2 ring-brand-primary/30"
                    : "border-brand-border opacity-60 hover:opacity-100"
                }`}
              >
                <img
                  src={imgSrc}
                  alt={`${project.title} preview ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Overview */}
      <div>
        <div className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-primary mb-1">
          {project.category}
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-text">
          {project.title}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-brand-muted leading-relaxed font-normal">
          {project.description || project.desc}
        </p>
      </div>

      {/* Metrics Row */}
      {project.metrics && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {Object.entries(project.metrics).map(([key, val]) => (
            <div
              key={key}
              className="p-3.5 rounded-xl glass-panel border border-brand-border text-center"
            >
              <div className="text-base sm:text-lg font-bold font-mono text-brand-primary">
                {val}
              </div>
              <div className="text-[11px] font-mono uppercase text-brand-muted mt-0.5">
                {key}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Problem Statement, Proposed Solution & Objectives */}
      {(project.problemStatement || project.proposedSolution || project.objectives) && (
        <div className="grid sm:grid-cols-2 gap-4">
          {project.problemStatement && (
            <div className="p-4 rounded-xl glass-panel border border-brand-border space-y-2">
              <div className="text-xs font-mono uppercase font-bold text-amber-400 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Problem Statement</span>
              </div>
              <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                {project.problemStatement}
              </p>
            </div>
          )}

          {project.proposedSolution && (
            <div className="p-4 rounded-xl glass-panel border border-brand-border space-y-2">
              <div className="text-xs font-mono uppercase font-bold text-emerald-400 flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5" />
                <span>Proposed Solution</span>
              </div>
              <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                {project.proposedSolution}
              </p>
            </div>
          )}

          {Array.isArray(project.objectives) && project.objectives.length > 0 && (
            <div className="sm:col-span-2 p-4 rounded-xl glass-panel border border-brand-border space-y-2.5">
              <div className="text-xs font-mono uppercase font-bold text-brand-primary flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5" />
                <span>Project Objectives</span>
              </div>
              <ul className="grid sm:grid-cols-3 gap-2.5">
                {project.objectives.map((obj, idx) => (
                  <li
                    key={idx}
                    className="text-xs text-brand-muted leading-relaxed flex items-start gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-1.5 shrink-0" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Architectural Specifications */}
      {project.architecture && (
        <div>
          <h3 className="text-base font-bold text-brand-text mb-3 flex items-center gap-2">
            <Server className="w-4 h-4 text-brand-primary" />
            System Architecture Specifications
          </h3>

          <div className="grid sm:grid-cols-2 gap-3.5">
            {Object.entries(project.architecture).map(([layer, spec]) => (
              <div
                key={layer}
                className="p-4 rounded-xl glass-panel border border-brand-border"
              >
                <div className="text-xs font-mono uppercase font-bold text-brand-primary mb-1">
                  {layer} Layer
                </div>
                <div className="text-xs sm:text-sm text-brand-text leading-relaxed">
                  {spec}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Key Features & Highlights */}
      {project.highlights && (
        <div>
          <h3 className="text-base font-bold text-brand-text mb-3 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            Key Engineering Features & My Contributions
          </h3>

          <div className="space-y-2">
            {project.highlights.map((h, i) => (
              <div
                key={i}
                className="p-3 rounded-xl glass-panel border border-brand-border flex items-start gap-3"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-1.5 shrink-0" />
                <span className="text-xs sm:text-sm text-brand-muted">{h}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Development Process (Timeline) & Actual Outcomes */}
      {(project.timeline || project.outcomes) && (
        <div className="grid sm:grid-cols-2 gap-4">
          {Array.isArray(project.timeline) && project.timeline.length > 0 && (
            <div className="p-4 rounded-xl glass-panel border border-brand-border space-y-3">
              <div className="text-xs font-mono uppercase font-bold text-brand-primary flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>Development Process</span>
              </div>
              <div className="space-y-2.5">
                {project.timeline.map((step, i) => (
                  <div key={i} className="text-xs space-y-0.5">
                    <div className="font-semibold text-brand-text">
                      0{i + 1}. {step.title}
                    </div>
                    <div className="text-brand-muted">{step.note}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {Array.isArray(project.outcomes) && project.outcomes.length > 0 && (
            <div className="p-4 rounded-xl glass-panel border border-brand-border space-y-3">
              <div className="text-xs font-mono uppercase font-bold text-emerald-400 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5" />
                <span>Results & Actual Outcomes</span>
              </div>
              <ul className="space-y-2">
                {project.outcomes.map((out, i) => (
                  <li
                    key={i}
                    className="text-xs text-brand-muted leading-relaxed flex items-start gap-2"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                    <span>{out}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Tech Stack */}
      {project.stack && (
        <div className="pt-4 border-t border-brand-border">
          <div className="text-xs font-mono uppercase tracking-wider text-brand-muted mb-2.5">
            Technology Stack
          </div>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-lg text-xs font-mono font-medium glass-panel border border-brand-border text-brand-text"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Bottom Actions + Next/Prev Navigation */}
      <div className="pt-4 border-t border-brand-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {prevProject && onSelectProject && (
            <button
              onClick={() => {
                sounds.playPop();
                onSelectProject(prevProject);
              }}
              className="px-3 py-2 rounded-xl glass-panel border border-brand-border text-xs font-semibold text-brand-text hover:border-brand-primary transition flex items-center gap-1"
            >
              <ChevronLeft className="w-3.5 h-3.5 text-brand-primary" />
              <span className="truncate max-w-[120px]">
                {prevProject.shortTitle || prevProject.title}
              </span>
            </button>
          )}
          {nextProject && onSelectProject && (
            <button
              onClick={() => {
                sounds.playPop();
                onSelectProject(nextProject);
              }}
              className="px-3 py-2 rounded-xl glass-panel border border-brand-border text-xs font-semibold text-brand-text hover:border-brand-primary transition flex items-center gap-1"
            >
              <span className="truncate max-w-[120px]">
                {nextProject.shortTitle || nextProject.title}
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-brand-primary" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5 justify-end">
          <Link
            to={`/projects/${project.slug || project.id}`}
            onClick={onClose}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] text-brand-onPrimary font-semibold text-xs shadow-md shadow-brand-primary/25 hover:opacity-95 transition"
          >
            <span>Open Full Case Study Page</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl glass-card text-brand-text font-semibold text-xs hover:border-brand-primary transition"
          >
            Close Dossier
          </button>
        </div>
      </div>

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
