import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Code2 } from "lucide-react";
import ProjectImage from "./ProjectImage";
import TechnologyBadge from "./TechnologyBadge";
import { sounds } from "../../utils/audio";

/**
 * Featured Project Showcase supporting 3 distinct editorial compositions:
 * - "right-image": Project 01 (Info left, Large 3D Image right)
 * - "left-image": Project 02 (Large 3D Image left, Info right)
 * - "full-width": Project 03 (Panoramic 3D showcase with editorial block below)
 */
export default function FeaturedProject({
  project,
  index,
  variant = "right-image",
  searchQuery = "",
  onToggleTech,
  onOpenModal,
}) {
  const reduceMotion = useReducedMotion();
  const numLabel = String(index + 1).padStart(2, "0");
  const liveLink = project.liveUrl || project.demo;
  const githubLink = project.github || project.repoUrl;

  const isFullWidth = variant === "full-width";
  const imageRight = variant === "right-image";

  const infoBlock = (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
      className={`space-y-5 ${
        isFullWidth ? "grid lg:grid-cols-12 gap-8 items-start space-y-0 pt-2" : ""
      }`}
    >
      <div className={isFullWidth ? "lg:col-span-7 space-y-3" : "space-y-3"}>
        <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-brand-muted">
          <span className="text-brand-primary font-bold">{numLabel}</span>
          <span>/</span>
          <span className="uppercase tracking-wider">{project.category}</span>
          <span>•</span>
          <span>{project.duration || project.year}</span>
        </div>

        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-brand-text group-hover:text-brand-primary transition-colors">
          {project.title}
        </h3>

        <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
          {project.desc}
        </p>

        <div className="text-xs font-mono text-brand-muted">
          Role: <span className="text-brand-text font-medium">{project.role}</span>
        </div>
      </div>

      <div className={isFullWidth ? "lg:col-span-5 space-y-5" : "space-y-5"}>
        {/* Staggered Technology Badges */}
        <div className="flex flex-wrap gap-1.5">
          {(project.stack || []).map((tech, techIdx) => (
            <TechnologyBadge
              key={tech}
              name={tech}
              index={techIdx}
              selected={searchQuery.trim().toLowerCase() === tech.toLowerCase()}
              onClick={(e) => {
                e.stopPropagation();
                sounds.playClick();
                onToggleTech?.(tech);
              }}
            />
          ))}
        </div>

        {/* Action Buttons (Appear last in stagger) */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: 0.28 }}
          className="pt-3 border-t border-brand-border flex flex-wrap items-center gap-4"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              sounds.playPop();
              onOpenModal?.(project);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-text text-brand-bg hover:bg-brand-primary hover:text-brand-onPrimary text-xs font-mono font-bold uppercase tracking-wider transition-colors group/btn"
          >
            <span>View Project</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
          </button>

          <Link
            to={`/projects/${project.slug || project.id}`}
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-brand-primary hover:underline"
          >
            <span>Full Case Study</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          {liveLink && (
            <a
              href={liveLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-brand-muted hover:text-brand-text transition"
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
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-brand-muted hover:text-brand-text transition"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          )}
        </motion.div>
      </div>
    </motion.div>
  );

  return (
    <article
      onClick={() => {
        sounds.playPop();
        onOpenModal?.(project);
      }}
      className="group cursor-pointer p-5 sm:p-8 rounded-3xl bg-brand-card border border-brand-border hover:border-brand-primary/40 transition-colors"
    >
      {isFullWidth ? (
        <div className="space-y-8">
          <ProjectImage
            src={project.image}
            alt={project.imageAlt || project.title}
            slug={project.slug || project.id}
            numberLabel={numLabel}
            aspectClass="aspect-[21/9]"
          />
          {infoBlock}
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className={`lg:col-span-7 ${imageRight ? "lg:order-2" : "lg:order-1"}`}>
            <ProjectImage
              src={project.image}
              alt={project.imageAlt || project.title}
              slug={project.slug || project.id}
              numberLabel={numLabel}
              aspectClass="aspect-[16/10]"
            />
          </div>
          <div className={`lg:col-span-5 ${imageRight ? "lg:order-1" : "lg:order-2"}`}>
            {infoBlock}
          </div>
        </div>
      )}
    </article>
  );
}
