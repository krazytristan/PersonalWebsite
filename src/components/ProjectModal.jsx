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
      : [project.heroImage || project.image].filter(Boolean);

  const activeImage =
    galleryImages[activeImageIdx] || project.heroImage || project.image;
  const liveLink = project.liveUrl || project.demo;
  const githubLink = project.github || project.repoUrl;

  return (
    <div className="flex flex-col space-y-6 text-white">
      {/* Visual Header Image + Interactive Gallery Switcher */}
      <div className="space-y-3">
        <div className="relative rounded-2xl overflow-hidden aspect-[16/8] bg-[#111111] border border-white/[0.12] group">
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
            className="absolute top-3 right-3 z-20 px-3 py-1.5 rounded-full bg-[#090909]/85 backdrop-blur-md border border-white/[0.16] text-[11px] font-mono text-white hover:border-white/40 flex items-center gap-1.5 transition-colors"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Expand</span>
          </button>

          <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/90 via-transparent to-transparent pointer-events-none" />

          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-2 text-white">
            <div>
              {project.badge && (
                <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-white text-[#090909] shadow">
                  {project.badge}
                </span>
              )}
              <div className="text-xs font-mono text-[#B3B3B3] mt-1.5 flex flex-wrap items-center gap-2">
                <span>{project.duration || project.year}</span>
                {project.role && (
                  <>
                    <span>•</span>
                    <span>{project.role}</span>
                  </>
                )}
              </div>
            </div>

            {(liveLink || githubLink) && (
              <div className="flex items-center gap-2">
                {liveLink && (
                  <a
                    href={liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-[#090909] hover:bg-[#D4D4D4] text-xs font-mono font-bold transition-colors"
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
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#171717] border border-white/[0.15] text-white hover:border-white/35 text-xs font-mono font-semibold transition-colors"
                  >
                    <Code2 className="w-3.5 h-3.5 text-[#A3A3A3]" />
                    <span>Source Code</span>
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
                    ? "border-white ring-2 ring-white/30 opacity-100"
                    : "border-white/[0.12] opacity-55 hover:opacity-100"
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
        <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#A3A3A3] mb-1">
          {project.category}
        </div>
        <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
          {project.title}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#B3B3B3] leading-relaxed font-normal">
          {project.description || project.desc}
        </p>
      </div>

      {/* Metrics Row */}
      {project.metrics && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {Object.entries(project.metrics).map(([key, val]) => (
            <div
              key={key}
              className="p-3.5 rounded-xl bg-[#171717] border border-white/[0.10] text-center"
            >
              <div className="text-base sm:text-lg font-bold font-mono text-white">
                {val}
              </div>
              <div className="text-[11px] font-mono uppercase text-[#858585] mt-0.5">
                {key}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Problem Statement, Proposed Solution & Objectives */}
      {(project.problemStatement ||
        project.proposedSolution ||
        project.objectives) && (
        <div className="grid sm:grid-cols-2 gap-4">
          {project.problemStatement && (
            <div className="p-4 rounded-xl bg-[#171717] border border-white/[0.10] space-y-2">
              <div className="text-xs font-mono uppercase font-bold text-[#D4D4D4] flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-[#A3A3A3]" />
                <span>Problem &amp; Purpose</span>
              </div>
              <p className="text-xs sm:text-sm text-[#B3B3B3] leading-relaxed">
                {project.problemStatement}
              </p>
            </div>
          )}

          {project.proposedSolution && (
            <div className="p-4 rounded-xl bg-[#171717] border border-white/[0.10] space-y-2">
              <div className="text-xs font-mono uppercase font-bold text-white flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5 text-[#D4D4D4]" />
                <span>Solution</span>
              </div>
              <p className="text-xs sm:text-sm text-[#B3B3B3] leading-relaxed">
                {project.proposedSolution}
              </p>
            </div>
          )}

          {Array.isArray(project.objectives) && project.objectives.length > 0 && (
            <div className="sm:col-span-2 p-4 rounded-xl bg-[#171717] border border-white/[0.10] space-y-2.5">
              <div className="text-xs font-mono uppercase font-bold text-[#D4D4D4] flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-[#A3A3A3]" />
                <span>Core Objectives</span>
              </div>
              <ul className="grid sm:grid-cols-3 gap-2.5">
                {project.objectives.map((obj, idx) => (
                  <li
                    key={idx}
                    className="text-xs text-[#B3B3B3] leading-relaxed flex items-start gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4D4D4] mt-1.5 shrink-0" />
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
          <h3 className="text-base font-bold text-white mb-3 flex items-center gap-2">
            <Server className="w-4 h-4 text-[#A3A3A3]" />
            <span>System Architecture</span>
          </h3>

          <div className="grid sm:grid-cols-2 gap-3.5">
            {Object.entries(project.architecture).map(([layer, spec]) => (
              <div
                key={layer}
                className="p-4 rounded-xl bg-[#171717] border border-white/[0.10]"
              >
                <div className="text-xs font-mono uppercase font-bold text-[#D4D4D4] mb-1">
                  {layer} Layer
                </div>
                <div className="text-xs sm:text-sm text-[#B3B3B3] leading-relaxed">
                  {spec}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Key Features */}
      {project.highlights && (
        <div>
          <h3 className="text-base font-bold text-white mb-3 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#D4D4D4]" />
            <span>Key Engineering Features</span>
          </h3>

          <div className="space-y-2">
            {project.highlights.map((h, i) => (
              <div
                key={i}
                className="p-3 rounded-xl bg-[#171717] border border-white/[0.10] flex items-start gap-3"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#A3A3A3] mt-1.5 shrink-0" />
                <span className="text-xs sm:text-sm text-[#B3B3B3]">{h}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Process & Outcomes */}
      {(project.timeline || project.outcomes) && (
        <div className="grid sm:grid-cols-2 gap-4">
          {Array.isArray(project.timeline) && project.timeline.length > 0 && (
            <div className="p-4 rounded-xl bg-[#171717] border border-white/[0.10] space-y-3">
              <div className="text-xs font-mono uppercase font-bold text-[#D4D4D4] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#A3A3A3]" />
                <span>Workflow &amp; Timeline</span>
              </div>
              <div className="space-y-2.5">
                {project.timeline.map((step, i) => (
                  <div key={i} className="text-xs space-y-0.5">
                    <div className="font-semibold text-white">
                      {String(i + 1).padStart(2, "0")}. {step.title}
                    </div>
                    <div className="text-[#858585]">{step.note}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {Array.isArray(project.outcomes) && project.outcomes.length > 0 && (
            <div className="p-4 rounded-xl bg-[#171717] border border-white/[0.10] space-y-3">
              <div className="text-xs font-mono uppercase font-bold text-white flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-[#D4D4D4]" />
                <span>Verified Outcomes</span>
              </div>
              <ul className="space-y-2">
                {project.outcomes.map((out, i) => (
                  <li
                    key={i}
                    className="text-xs text-[#B3B3B3] leading-relaxed flex items-start gap-2"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#D4D4D4] mt-0.5 shrink-0" />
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
        <div className="pt-4 border-t border-white/[0.10]">
          <div className="text-xs font-mono uppercase tracking-wider text-[#858585] mb-2.5">
            Technology Stack
          </div>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-[#171717] border border-white/[0.12] text-[#D4D4D4]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Bottom Actions */}
      <div className="pt-4 border-t border-white/[0.10] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {prevProject && onSelectProject && (
            <button
              type="button"
              onClick={() => {
                sounds.playPop();
                onSelectProject(prevProject);
              }}
              className="px-3 py-2 rounded-full bg-[#171717] border border-white/[0.12] text-xs font-mono text-[#D4D4D4] hover:border-white/35 hover:text-white transition-colors flex items-center gap-1"
            >
              <ChevronLeft className="w-3.5 h-3.5 text-[#A3A3A3]" />
              <span className="truncate max-w-[120px]">
                {prevProject.shortTitle || prevProject.title}
              </span>
            </button>
          )}
          {nextProject && onSelectProject && (
            <button
              type="button"
              onClick={() => {
                sounds.playPop();
                onSelectProject(nextProject);
              }}
              className="px-3 py-2 rounded-full bg-[#171717] border border-white/[0.12] text-xs font-mono text-[#D4D4D4] hover:border-white/35 hover:text-white transition-colors flex items-center gap-1"
            >
              <span className="truncate max-w-[120px]">
                {nextProject.shortTitle || nextProject.title}
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-[#A3A3A3]" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5 justify-end">
          <Link
            to={`/projects/${project.slug || project.id}`}
            onClick={onClose}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#090909] hover:bg-[#D4D4D4] font-mono font-bold text-xs uppercase tracking-wider transition-colors"
          >
            <span>Open Full Case Study</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-full bg-[#171717] border border-white/[0.12] text-[#D4D4D4] hover:text-white font-mono text-xs hover:border-white/35 transition-colors"
          >
            Close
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
