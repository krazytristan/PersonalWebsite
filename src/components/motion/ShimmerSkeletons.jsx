import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

/**
 * Geometry-matched Shimmer Skeleton for Bento Project Cards
 * Matches aspect-video thumbnail, 2 title bars, and 3 tech-stack pill placeholders.
 */
export function ProjectCardSkeleton() {
  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/80 overflow-hidden flex flex-col h-full">
      <div className="aspect-video w-full bg-zinc-800/80 shimmer-sweep" />
      <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
        <div className="space-y-3">
          <div className="h-5 w-3/4 rounded-lg bg-zinc-800/90 shimmer-sweep" />
          <div className="h-3.5 w-full rounded-md bg-zinc-800/70 shimmer-sweep" />
          <div className="h-3.5 w-5/6 rounded-md bg-zinc-800/70 shimmer-sweep" />
        </div>
        <div className="flex items-center gap-2 pt-2">
          <div className="h-6 w-16 rounded-full bg-zinc-800/80 shimmer-sweep" />
          <div className="h-6 w-20 rounded-full bg-zinc-800/80 shimmer-sweep" />
          <div className="h-6 w-14 rounded-full bg-zinc-800/80 shimmer-sweep" />
        </div>
      </div>
    </div>
  );
}

export function BentoProjectSkeletonGrid({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <ProjectCardSkeleton key={idx} />
      ))}
    </div>
  );
}

/**
 * Geometry-matched Shimmer Skeleton for Timeline Milestones
 */
export function MilestoneTimelineSkeleton({ count = 3 }) {
  return (
    <div className="space-y-6">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="relative pl-8 sm:pl-12">
          {/* Vertical spine dot */}
          <span className="absolute left-0 sm:left-2 top-6 w-3.5 h-3.5 rounded-full bg-zinc-800 border border-white/10 shimmer-sweep" />
          <div className="rounded-2xl border border-white/10 bg-zinc-900/80 p-6 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div className="h-5 w-24 rounded-full bg-zinc-800/90 shimmer-sweep" />
              <div className="h-4 w-32 rounded-md bg-zinc-800/70 shimmer-sweep" />
            </div>
            <div className="h-6 w-2/3 rounded-lg bg-zinc-800/90 shimmer-sweep" />
            <div className="space-y-2">
              <div className="h-3.5 w-full rounded-md bg-zinc-800/70 shimmer-sweep" />
              <div className="h-3.5 w-4/5 rounded-md bg-zinc-800/70 shimmer-sweep" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Geometry-matched Shimmer Skeleton for Skill Cards
 */
export function SkillGridSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-2xl border border-white/10 bg-zinc-900/80 p-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-zinc-800/90 shimmer-sweep" />
              <div className="space-y-1.5">
                <div className="h-4 w-28 rounded-md bg-zinc-800/90 shimmer-sweep" />
                <div className="h-3 w-20 rounded-md bg-zinc-800/70 shimmer-sweep" />
              </div>
            </div>
            <div className="h-5 w-12 rounded-full bg-zinc-800/80 shimmer-sweep" />
          </div>
          <div className="h-2 w-full rounded-full bg-zinc-800/80 shimmer-sweep" />
        </div>
      ))}
    </div>
  );
}

/**
 * Geometry-matched Shimmer Skeleton for Admin KPI Row & Data Table Rows
 */
export function AdminKPIRowSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {Array.from({ length: 4 }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-2xl border border-white/10 bg-zinc-900/80 p-5 space-y-3"
        >
          <div className="flex items-center justify-between">
            <div className="h-3.5 w-24 rounded bg-zinc-800/80 shimmer-sweep" />
            <div className="w-8 h-8 rounded-xl bg-zinc-800/90 shimmer-sweep" />
          </div>
          <div className="h-7 w-28 rounded-lg bg-zinc-800/90 shimmer-sweep" />
          <div className="h-3 w-32 rounded bg-zinc-800/70 shimmer-sweep" />
        </div>
      ))}
    </div>
  );
}

export function AdminTableSkeleton({ rows = 5 }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/80 overflow-hidden">
      <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between gap-4">
        <div className="h-4 w-36 rounded bg-zinc-800/90 shimmer-sweep" />
        <div className="h-4 w-24 rounded bg-zinc-800/70 shimmer-sweep" />
      </div>
      <div className="divide-y divide-white/5">
        {Array.from({ length: rows }).map((_, idx) => (
          <div key={idx} className="px-5 py-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <div className="w-9 h-9 rounded-xl bg-zinc-800/90 shrink-0 shimmer-sweep" />
              <div className="space-y-1.5 flex-1 max-w-xs">
                <div className="h-4 w-3/4 rounded bg-zinc-800/90 shimmer-sweep" />
                <div className="h-3 w-1/2 rounded bg-zinc-800/70 shimmer-sweep" />
              </div>
            </div>
            <div className="hidden sm:block h-6 w-20 rounded-full bg-zinc-800/80 shimmer-sweep" />
            <div className="h-7 w-16 rounded-lg bg-zinc-800/80 shimmer-sweep" />
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Crossfade wrapper that dissolves skeletons cleanly when data is ready
 * and staggers in actual content with zero layout shift.
 */
export function ContentLoader({
  isLoading,
  skeleton,
  children,
  className = "",
  stagger = true,
}) {
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait">
      {isLoading ? (
        <motion.div
          key="content-skeleton"
          initial={{ opacity: 0.95 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.18 } }}
          className={className}
        >
          {skeleton}
        </motion.div>
      ) : (
        <motion.div
          key="content-loaded"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{
            opacity: 1,
            transition: stagger
              ? { duration: 0.28, staggerChildren: 0.06 }
              : { duration: 0.28 },
          }}
          className={className}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
