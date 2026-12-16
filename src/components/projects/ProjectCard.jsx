import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Code2, Eye } from "lucide-react";
import ProjectImage from "./ProjectImage";
import TechnologyBadge from "./TechnologyBadge";
import { sounds } from "../../utils/audio";

/**
 * Interactive Dark-Monochrome Agency Gallery Card:
 * - Supports "wide" horizontal split layout and "medium" vertical studio card
 * - Preserves consistent 16:10 screenshot proportions via 3D ProjectImage
 * - Includes status badge, category, description, interactive tech stack, and View Details / Dossier actions
 */
export default function ProjectCard({
  project,
  index,
  numberOffset = 1,
  layoutVariant = "medium",
  spanClass = "",
  searchQuery = "",
  onToggleTech,
  onOpenModal,
}) {
  const reduceMotion = useReducedMotion();
  const numLabel = String(index + numberOffset).padStart(2, "0");
  const slug = project.slug || project.id;
  const liveLink = project.liveUrl || project.demo;
  const githubLink = project.github || project.repoUrl;
  const isWide = layoutVariant === "wide";

  return (
    <motion.article
      layout
      initial={reduceMotion ? false : { opacity: 0.15, y: 22, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
      viewport={{ once: false, amount: 0.06 }}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.06, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      onClick={() => {
        sounds.playPop();
        onOpenModal?.(project);
      }}
      className={`group cursor-pointer h-full rounded-3xl glass-card p-5 sm:p-6 flex flex-col justify-between ${spanClass}`}
    >
      <div
        className={
          isWide
            ? "grid md:grid-cols-12 gap-6 lg:gap-8 items-center flex-1"
            : "space-y-5 flex-1"
        }
      >
        <div className={isWide ? "md:col-span-6 lg:col-span-7" : ""}>
          <ProjectImage
            src={project.image}
            fallbackSrc={project.fallbackImage}
            alt={project.imageAlt || project.title}
            slug={slug}
            numberLabel={numLabel}
            badge={project.badge}
            aspectClass="aspect-[16/10]"
            delay={Math.min(index * 0.05, 0.2)}
          />
        </div>

        <div
          className={
            isWide
              ? "md:col-span-6 lg:col-span-5 flex flex-col justify-between space-y-4 px-1"
              : "space-y-3.5 px-1"
          }
        >
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
              <div className="flex items-center gap-2 text-brand-muted">
                <span className="text-brand-text font-bold tabular-nums">
                  {numLabel}
                </span>
                <span className="text-brand-muted">/</span>
                <span className="uppercase tracking-wider">
                  {project.category}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {project.badge && (
                  <span className="px-2 py-0.5 rounded-full glass-subtle text-[10px] text-brand-secondaryText">
                    {project.badge}
                  </span>
                )}
                <span className="text-brand-muted tabular-nums">
                  {project.duration || project.year}
                </span>
              </div>
            </div>

            <h3
              className={`${
                isWide ? "text-2xl sm:text-[1.65rem]" : "text-xl"
              } font-extrabold tracking-[-0.02em] leading-snug text-brand-text group-hover:opacity-85 transition-opacity`}
            >
              {project.title}
            </h3>

            <p
              className={`text-sm text-brand-secondaryText leading-relaxed ${
                isWide ? "line-clamp-4" : "line-clamp-3"
              }`}
            >
              {project.desc || project.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {(project.stack || []).map((tech, tIdx) => (
              <TechnologyBadge
                key={tech}
                name={tech}
                index={tIdx}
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
      </div>

      {/* Footer Actions */}
      <div className="mt-5 pt-4 px-1 border-t border-brand-border flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            to={`/projects/${slug}`}
            onClick={(e) => {
              e.stopPropagation();
              sounds.playClick();
            }}
            className="btn-mono-primary inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[11px] font-mono font-bold uppercase tracking-[0.14em] group/btn"
          >
            <span>View Details</span>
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
              aria-label={`Quick inspect ${project.title}`}
              className="btn-mono-secondary inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-[11px] font-mono"
            >
              <Eye className="w-3.5 h-3.5 text-brand-muted" />
              <span>Dossier</span>
            </button>
          )}
        </div>

        {(liveLink || githubLink) && (
          <div className="flex items-center gap-2.5">
            {liveLink && (
              <a
                href={liveLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`Live preview for ${project.title}`}
                className="w-8 h-8 rounded-full glass-subtle hover:border-brand-primary/50 flex items-center justify-center text-brand-muted hover:text-brand-text transition-colors"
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
                aria-label={`Source code for ${project.title}`}
                className="w-8 h-8 rounded-full glass-subtle hover:border-brand-primary/50 flex items-center justify-center text-brand-muted hover:text-brand-text transition-colors"
              >
                <Code2 className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}
