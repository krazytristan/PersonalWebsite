import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Code2, Eye } from "lucide-react";
import ProjectImage from "./ProjectImage";
import TechnologyBadge from "./TechnologyBadge";
import { sounds } from "../../utils/audio";

/**
 * Editorial Agency Featured Case Study Showcase supporting distinct asymmetric layouts:
 * - "image-left": Large 3D frame left (7 cols), editorial dossier right (5 cols)
 * - "image-right": Editorial dossier left (5 cols), large 3D frame right (7 cols)
 * - "panoramic": Full-width 21:9 studio stage above split editorial breakdown (7 / 5 cols)
 */
export default function FeaturedProject({
  project,
  index,
  variant = "image-left",
  searchQuery = "",
  onToggleTech,
  onOpenModal,
}) {
  const reduceMotion = useReducedMotion();
  const numLabel = String(index + 1).padStart(2, "0");
  const slug = project.slug || project.id;
  const liveLink = project.liveUrl || project.demo;
  const githubLink = project.github || project.repoUrl;
  const highlights = Array.isArray(project.highlights)
    ? project.highlights.slice(0, 3)
    : [];
  const metricEntries = project.metrics
    ? Object.entries(project.metrics).slice(0, 3)
    : [];

  const isPanoramic = variant === "panoramic";
  const imageRight = variant === "image-right";

  const actionBar = (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0.2, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.06 }}
      transition={{ duration: 0.4, delay: 0.15 }}
      className="pt-4 border-t border-white/[0.12] flex flex-wrap items-center gap-3"
    >
      <Link
        to={`/projects/${slug}`}
        onClick={(e) => {
          e.stopPropagation();
          sounds.playClick();
        }}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#090909] hover:bg-[#D4D4D4] text-xs font-mono font-bold uppercase tracking-[0.14em] transition-colors shadow-lg group/btn focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
      >
        <span>View Case Study</span>
        <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
      </Link>

      {onOpenModal && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            sounds.playPop();
            onOpenModal(project);
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#171717] border border-white/[0.14] hover:bg-[#252525] hover:border-white/30 text-xs font-mono font-semibold text-[#D4D4D4] hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
        >
          <Eye className="w-3.5 h-3.5 text-[#A3A3A3]" />
          <span>Quick Dossier</span>
        </button>
      )}

      {liveLink && (
        <a
          href={liveLink}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono text-[#B3B3B3] hover:text-white transition-colors"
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
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono text-[#B3B3B3] hover:text-white transition-colors"
        >
          <Code2 className="w-3.5 h-3.5" />
          <span>Source Code</span>
        </a>
      )}
    </motion.div>
  );

  const infoBlock = (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0.18, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.06 }}
      transition={{ duration: 0.52, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={
        isPanoramic
          ? "grid lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-2"
          : "space-y-5"
      }
    >
      {/* Left Narrative Column */}
      <div className={isPanoramic ? "lg:col-span-7 space-y-4" : "space-y-4"}>
        {/* Index Number + Status + Category */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.08]">
          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-lg sm:text-xl font-black tracking-tight text-white tabular-nums">
              {numLabel}
            </span>
            <span className="h-px w-6 bg-white/25" />
            <span className="uppercase tracking-[0.16em] text-[#A3A3A3]">
              {project.category}
            </span>
          </div>

          <div className="flex items-center gap-2 text-[11px] font-mono">
            {project.badge && (
              <span className="px-2.5 py-0.5 rounded-full bg-[#252525] border border-white/[0.12] text-[#D4D4D4]">
                {project.badge}
              </span>
            )}
            <span className="text-[#858585] tabular-nums">
              {project.duration || project.year}
            </span>
          </div>
        </div>

        <h3 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-black tracking-[-0.03em] leading-[1.08] text-white group-hover:text-[#D4D4D4] transition-colors">
          {project.title}
        </h3>

        <p className="text-sm sm:text-[15px] text-[#B3B3B3] leading-relaxed">
          {project.description || project.desc}
        </p>

        {project.role && (
          <div className="text-xs font-mono text-[#858585]">
            Role:{" "}
            <span className="text-[#D4D4D4] font-medium">{project.role}</span>
          </div>
        )}

        {/* Real Highlights List */}
        {highlights.length > 0 && (
          <ul className="space-y-1.5 pt-1">
            {highlights.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 text-xs text-[#A3A3A3] leading-relaxed"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4D4D4]/70 mt-1.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Right Tech Stack, Metrics & Actions */}
      <div className={isPanoramic ? "lg:col-span-5 space-y-5" : "space-y-5"}>
        {metricEntries.length > 0 && (
          <div className="flex flex-wrap gap-2.5">
            {metricEntries.map(([key, val]) => (
              <div
                key={key}
                className="flex-1 min-w-[148px] px-3.5 py-2.5 rounded-xl bg-[#171717] border border-white/[0.10]"
              >
                <div className="text-xs sm:text-[13px] font-extrabold font-mono text-white">
                  {val}
                </div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#858585] mt-0.5">
                  {key}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="space-y-2">
          <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#858585]">
            Technology Stack
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(project.stack || []).map((tech, techIdx) => (
              <TechnologyBadge
                key={tech}
                name={tech}
                index={techIdx}
                selected={
                  searchQuery.trim().toLowerCase() === tech.toLowerCase()
                }
                onClick={(e) => {
                  e.stopPropagation();
                  sounds.playClick();
                  onToggleTech?.(tech);
                }}
              />
            ))}
          </div>
        </div>

        {actionBar}
      </div>
    </motion.div>
  );

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0.2, y: 22, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.05 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => {
        sounds.playPop();
        onOpenModal?.(project);
      }}
      className="group cursor-pointer relative p-5 sm:p-8 lg:p-10 rounded-3xl bg-[#111111] border border-white/[0.12] hover:border-white/30 shadow-[0_24px_70px_-30px_rgba(0,0,0,0.9)] transition-colors duration-300"
    >
      {isPanoramic ? (
        <div className="space-y-8">
          <ProjectImage
            src={project.heroImage || project.image}
            fallbackSrc={project.fallbackImage}
            alt={project.imageAlt || project.title}
            slug={slug}
            numberLabel={numLabel}
            badge={project.badge}
            aspectClass="aspect-[16/9] sm:aspect-[21/9]"
          />
          {infoBlock}
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div
            className={`lg:col-span-7 ${
              imageRight ? "lg:order-2" : "lg:order-1"
            }`}
          >
            <ProjectImage
              src={project.heroImage || project.image}
              fallbackSrc={project.fallbackImage}
              alt={project.imageAlt || project.title}
              slug={slug}
              numberLabel={numLabel}
              badge={project.badge}
              aspectClass="aspect-[16/10]"
              priority={index === 0}
            />
          </div>
          <div
            className={`lg:col-span-5 ${
              imageRight ? "lg:order-1" : "lg:order-2"
            }`}
          >
            {infoBlock}
          </div>
        </div>
      )}
    </motion.article>
  );
}
