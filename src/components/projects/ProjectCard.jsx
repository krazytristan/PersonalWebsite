import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Code2 } from "lucide-react";
import ProjectImage from "./ProjectImage";
import TechnologyBadge from "./TechnologyBadge";
import { sounds } from "../../utils/audio";

/**
 * Interactive Secondary Project Card with staggered entrance,
 * 3D ProjectImage container, TechnologyBadge stack, and hover elevation.
 */
export default function ProjectCard({
  project,
  index,
  numberOffset = 4,
  searchQuery = "",
  onToggleTech,
  onOpenModal,
}) {
  const reduceMotion = useReducedMotion();
  const numLabel = String(index + numberOffset).padStart(2, "0");
  const liveLink = project.liveUrl || project.demo;
  const githubLink = project.github || project.repoUrl;

  return (
    <motion.article
      layout
      initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduceMotion ? undefined : { opacity: 0, scale: 0.94 }}
      viewport={{ once: true, amount: 0.15 }}
      whileHover={reduceMotion ? undefined : { y: -5 }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => {
        sounds.playPop();
        onOpenModal?.(project);
      }}
      className="group cursor-pointer rounded-3xl bg-brand-card border border-brand-border hover:border-brand-primary/50 p-4 sm:p-5 flex flex-col justify-between space-y-5 transition-colors shadow-lg"
    >
      <div className="space-y-5">
        <ProjectImage
          src={project.image}
          alt={project.imageAlt || project.title}
          slug={project.slug || project.id}
          numberLabel={numLabel}
          aspectClass="aspect-[16/10]"
          delay={index * 0.06}
        />

        <div className="space-y-3 px-1">
          <div className="flex items-center justify-between text-[11px] font-mono text-brand-muted">
            <span className="text-brand-primary font-bold">
              {numLabel} — {project.category}
            </span>
            <span>{project.year}</span>
          </div>

          <h3 className="text-xl font-bold text-brand-text group-hover:text-brand-primary transition-colors">
            {project.title}
          </h3>

          <p className="text-sm text-brand-muted leading-relaxed line-clamp-3">
            {project.desc}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {(project.stack || []).map((tech, tIdx) => (
              <TechnologyBadge
                key={tech}
                name={tech}
                index={tIdx}
                selected={searchQuery.trim().toLowerCase() === tech.toLowerCase()}
                onClick={(e) => {
                  e.stopPropagation();
                  sounds.playClick();
                  onToggleTech?.(tech);
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="pt-4 px-1 border-t border-brand-border flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-brand-primary group-hover:underline">
            <span>View Project</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </span>

          <Link
            to={`/projects/${project.slug || project.id}`}
            onClick={(e) => e.stopPropagation()}
            className="text-[11px] font-mono text-brand-muted hover:text-brand-text transition"
          >
            Case Study
          </Link>
        </div>

        <div className="flex items-center gap-3">
          {liveLink && (
            <a
              href={liveLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`Live demo for ${project.title}`}
              className="text-brand-muted hover:text-brand-primary transition"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          {githubLink && (
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`GitHub source for ${project.title}`}
              className="text-brand-muted hover:text-brand-primary transition"
            >
              <Code2 className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
