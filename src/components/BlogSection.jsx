import { useState, useEffect, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import {
  Calendar,
  Clock,
  ArrowUpRight,
  Search,
  X,
  ArrowUpDown,
  ChevronDown,
  Sparkles,
} from "lucide-react";
import { getStoredPosts } from "../data/posts";
import SectionWatermark from "./motion/SectionWatermark";
import { sounds } from "../utils/audio";

function formatPostDate(dateStr) {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

/**
 * Interactive Half-Preview -> Expand-on-Hover Blog Card:
 * - Default state renders a sleek compact half-view: cropped cover peek, index, metadata, headline, and soft-masked preview edge
 * - Placing cursor over the card (or focusing/tapping toggle on touch) expands cover height, full excerpt, topic tags, and action CTA smoothly
 */
function ExpandableBlogCard({
  post,
  index,
  isFeatured,
  isExpanded,
  hasAnyExpanded,
  canHover,
  reduceMotion,
  onHoverStart,
  onHoverEnd,
  onToggleExpand,
}) {
  const spotRef = useRef(null);

  const handleMouseMove = (e) => {
    if (reduceMotion || !canHover || !spotRef.current) return;
    const rect = spotRef.current.getBoundingClientRect();
    spotRef.current.style.setProperty("--bx", `${Math.round(e.clientX - rect.left)}px`);
    spotRef.current.style.setProperty("--by", `${Math.round(e.clientY - rect.top)}px`);
  };

  const readTime = post.readTime || post.readingTimeText;
  const primaryCategory = post.category || post.tags?.[0] || "Engineering";
  const isDimmed = canHover && hasAnyExpanded && !isExpanded;

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0.15, y: 18, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.06 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.24) }}
      onMouseEnter={() => {
        if (canHover) onHoverStart(post.id);
      }}
      onMouseLeave={() => {
        if (canHover) onHoverEnd(post.id);
      }}
      onMouseMove={handleMouseMove}
      onFocus={() => {
        if (canHover) onHoverStart(post.id);
      }}
      onBlur={(e) => {
        if (canHover && !e.currentTarget.contains(e.relatedTarget)) {
          onHoverEnd(post.id);
        }
      }}
      className={`group relative rounded-2xl border overflow-hidden transition-[border-color,box-shadow,opacity,background-color] duration-300 ${
        isExpanded
          ? "bg-brand-card border-brand-primary/45 shadow-[0_24px_64px_rgba(0,0,0,0.22)] dark:shadow-[0_26px_70px_rgba(0,0,0,0.62)] opacity-100"
          : isDimmed
            ? "bg-brand-card/70 border-brand-border opacity-75"
            : "bg-brand-card border-brand-border hover:border-brand-primary/35 opacity-100"
      }`}
    >
      {/* Top Animated Hairline Accent Bar */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ scaleX: isExpanded ? 1 : 0, opacity: isExpanded ? 1 : 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] z-20 origin-left bg-gradient-to-r from-[var(--brand-primary)] via-[var(--brand-accent)] to-transparent"
      />

      {/* Subtle Cursor Radial Highlight */}
      {!reduceMotion && canHover && (
        <div
          ref={spotRef}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-10 transition-opacity duration-300 ${
            isExpanded ? "opacity-100" : "opacity-0"
          }`}
          style={{
            background:
              "radial-gradient(320px circle at var(--bx, -999px) var(--by, -999px), rgba(var(--brand-primary-rgb), 0.09), transparent 72%)",
          }}
        />
      )}

      <Link
        to={`/blog/${post.slug || post.id}`}
        onClick={() => sounds.playClick()}
        className="relative z-10 block focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary rounded-2xl"
      >
        {/* Expandable Top Cover Peek (Half Height -> Expanded Frame) */}
        <motion.div
          initial={false}
          animate={
            reduceMotion
              ? undefined
              : { height: isExpanded ? 204 : 124 }
          }
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full h-[124px] overflow-hidden bg-zinc-900 border-b border-brand-border"
        >
          {post.cover ? (
            <img
              src={post.cover}
              alt={post.title}
              loading="lazy"
              className={`w-full h-full object-cover transition-all duration-700 ${
                isExpanded
                  ? "scale-[1.04] grayscale-0 contrast-[1.04]"
                  : "scale-100 grayscale-[45%] brightness-[0.88]"
              }`}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[var(--brand-primary)]/30 to-zinc-900" />
          )}

          {/* Editorial Scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
          />

          {/* Top Left Index & Category */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-100">
              <span className="text-zinc-400">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-zinc-600">/</span>
              <span>{primaryCategory}</span>
            </div>

            {isFeatured && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white text-zinc-950 text-[10px] font-mono font-bold uppercase tracking-[0.14em] shadow-sm">
                <Sparkles className="w-2.5 h-2.5" />
                <span>Featured</span>
              </span>
            )}
          </div>
        </motion.div>

        {/* Compact Half Body -> Expanding Details */}
        <div className="p-5 sm:p-6">
          {/* Date & Read Time Row */}
          <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-brand-muted mb-2.5">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3 h-3 text-brand-primary" />
              {formatPostDate(post.date)}
            </span>

            {readTime && (
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3 h-3 text-brand-primary" />
                {readTime}
              </span>
            )}
          </div>

          {/* Headline */}
          <h3
            className={`text-lg sm:text-xl font-extrabold tracking-tight leading-snug transition-colors duration-200 ${
              isExpanded
                ? "text-brand-primary"
                : "text-brand-text line-clamp-2"
            }`}
          >
            {post.title}
          </h3>

          {/* Half-Faded Peek Teaser When Collapsed */}
          {!isExpanded && (
            <div className="relative mt-2.5 pt-2.5 border-t border-brand-border/60">
              <p
                className="text-xs sm:text-sm text-brand-muted leading-relaxed line-clamp-2 pr-2"
                style={{
                  maskImage:
                    "linear-gradient(to bottom, black 25%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, black 25%, transparent 100%)",
                }}
              >
                {post.excerpt}
              </p>
              <div className="mt-2.5 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-brand-muted">
                <span>
                  {canHover ? "Hover to expand essay" : "Tap preview to expand"}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    sounds.playPop();
                    onToggleExpand(post.id);
                  }}
                  aria-label={`Expand ${post.title}`}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full glass-subtle text-brand-text hover:border-brand-primary/40 transition"
                >
                  <span>Expand</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
              </div>
            </div>
          )}

          {/* Smoothly Expanding Full Editorial Drawer on Cursor Place */}
          <AnimatePresence initial={false}>
            {isExpanded && (
              <motion.div
                key="expanded-body"
                initial={
                  reduceMotion ? false : { height: 0, opacity: 0 }
                }
                animate={{ height: "auto", opacity: 1 }}
                exit={
                  reduceMotion ? undefined : { height: 0, opacity: 0 }
                }
                transition={{
                  height: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.26, ease: "easeOut" },
                }}
                className="overflow-hidden"
              >
                <div className="pt-3.5 space-y-4">
                  <p className="text-sm text-brand-secondaryText leading-relaxed">
                    {post.excerpt}
                  </p>

                  {post.tags?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-full bg-brand-subtle border border-brand-border text-[10px] font-mono text-brand-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="pt-3.5 border-t border-brand-border flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.14em] text-brand-text group-hover:text-brand-primary transition-colors">
                      <span>Read Full Article</span>
                      <ArrowUpRight className="w-4 h-4 translate-x-0 translate-y-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>

                    {!canHover && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          sounds.playPop();
                          onToggleExpand(post.id);
                        }}
                        aria-label={`Collapse ${post.title}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full glass-subtle text-[10px] font-mono uppercase tracking-[0.14em] text-brand-muted hover:text-brand-text transition"
                      >
                        <span>Close</span>
                        <ChevronDown className="w-3 h-3 rotate-180" />
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Link>
    </motion.div>
  );
}

export default function BlogSection() {
  const reduceMotion = useReducedMotion();
  const [posts, setPosts] = useState(() => getStoredPosts());
  const [selectedTag, setSelectedTag] = useState("All Articles");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("newest"); // "newest" | "oldest"
  const [activePostId, setActivePostId] = useState(null);
  const [canHover, setCanHover] = useState(() => {
    if (typeof window === "undefined") return true;
    return window.matchMedia("(pointer: fine)").matches;
  });

  useEffect(() => {
    const handleUpdate = () => setPosts(getStoredPosts());
    window.addEventListener("posts-updated", handleUpdate);
    return () => window.removeEventListener("posts-updated", handleUpdate);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(pointer: fine)");
    const sync = () => setCanHover(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  // Only show published articles publicly (hide draft / unpublished)
  const publishedPosts = useMemo(() => {
    return posts.filter(
      (p) => p.published !== false && p.status !== "draft"
    );
  }, [posts]);

  // Compute unique categories/tags that actually have articles
  const allCategories = useMemo(() => {
    const set = new Set();
    publishedPosts.forEach((p) => {
      if (p.category) set.add(p.category);
      p.tags?.forEach((t) => set.add(t));
    });
    return ["All Articles", ...Array.from(set)];
  }, [publishedPosts]);

  // Filter & Sort articles
  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = publishedPosts.filter((p) => {
      const matchCat =
        selectedTag === "All Articles" ||
        p.category === selectedTag ||
        p.tags?.includes(selectedTag);
      const matchSearch =
        !q ||
        p.title?.toLowerCase().includes(q) ||
        p.excerpt?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q) ||
        p.tags?.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });

    return [...list].sort((a, b) => {
      const da = new Date(a.date || 0).getTime();
      const db = new Date(b.date || 0).getTime();
      return sortOrder === "newest" ? db - da : da - db;
    });
  }, [publishedPosts, selectedTag, searchQuery, sortOrder]);

  return (
    <section
      id="blog"
      className="relative py-24 sm:py-32 lg:py-36 bg-transparent text-brand-text overflow-hidden border-t border-brand-border"
    >
      <SectionWatermark
        index="07"
        label="BLOG"
        sublabel="FIELD NOTES & ESSAYS"
        direction="ltr"
      />

      {/* Subtle Monochrome Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 right-[-10%] w-[520px] h-[520px] rounded-full blur-[160px]"
        style={{ background: "rgba(var(--brand-primary-rgb), 0.08)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* ================= SECTION INTRODUCTION ================= */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10 sm:mb-14">
          <div className="max-w-3xl space-y-4">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0.15, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.06 }}
              className="text-xs font-mono tracking-[0.22em] uppercase text-brand-primary"
            >
              07 / THOUGHTS &amp; INSIGHTS
            </motion.div>

            <motion.h2
              initial={reduceMotion ? false : { opacity: 0.15, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.06 }}
              transition={{ delay: 0.05 }}
              className="text-[clamp(2.25rem,5.2vw,4.35rem)] font-black tracking-[-0.035em] leading-[0.98] text-brand-text"
            >
              Ideas, Insights &amp;{" "}
              <span className="gradient-brand editorial-cursive">
                Perspectives.
              </span>
            </motion.h2>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0.15, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.06 }}
              transition={{ delay: 0.12 }}
              className="text-base sm:text-lg text-brand-muted leading-relaxed max-w-2xl"
            >
              A collection of thoughts, lessons, technical explorations, and
              experiences from my journey in technology, software engineering,
              and{" "}
              <span className="editorial-cursive text-brand-text">
                education.
              </span>
            </motion.p>
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles..."
                aria-label="Search articles"
                className="w-full pl-9 pr-8 py-2.5 rounded-full glass-subtle text-xs font-mono text-brand-text placeholder-brand-muted focus:outline-none focus:border-brand-primary transition"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear article search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-muted hover:text-brand-text"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full glass-subtle text-xs font-mono text-brand-text">
              <ArrowUpDown className="w-3.5 h-3.5 text-brand-primary shrink-0" />
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                aria-label="Sort articles"
                className="bg-transparent focus:outline-none cursor-pointer text-brand-text"
              >
                <option
                  value="newest"
                  className="bg-brand-surface text-brand-text"
                >
                  Newest First
                </option>
                <option
                  value="oldest"
                  className="bg-brand-surface text-brand-text"
                >
                  Oldest First
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* ================= CATEGORY FILTERS ================= */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-brand-border">
          <div className="flex flex-wrap items-center gap-1.5">
            {allCategories.map((cat) => {
              const isActive = selectedTag === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    sounds.playClick();
                    setSelectedTag(cat);
                    setActivePostId(null);
                  }}
                  className={`relative px-4 py-2 rounded-full text-xs font-mono whitespace-nowrap transition-colors shrink-0 ${
                    isActive
                      ? "text-brand-text font-semibold"
                      : "text-brand-muted hover:text-brand-text"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="blogFilterPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-brand-primary/15 border border-brand-primary/40 -z-0"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          <span className="hidden sm:inline text-xs font-mono text-brand-muted tabular-nums shrink-0">
            {filteredPosts.length}{" "}
            {filteredPosts.length === 1 ? "article" : "articles"}
          </span>
        </div>

        {/* ================= INTERACTIVE EXPANDABLE ARTICLE DECK ================= */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedTag + searchQuery + sortOrder}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.26 }}
          >
            {filteredPosts.length === 0 ? (
              <div className="py-16 text-center rounded-2xl border border-brand-border bg-brand-subtle space-y-3">
                <p className="text-sm font-mono text-brand-muted">
                  No articles match your current search or category filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTag("All Articles");
                    setSearchQuery("");
                  }}
                  className="px-4 py-2 rounded-full border border-brand-border hover:border-brand-primary text-xs font-mono text-brand-text transition"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-start">
                {filteredPosts.map((post, idx) => (
                  <ExpandableBlogCard
                    key={post.id}
                    post={post}
                    index={idx}
                    isFeatured={idx === 0 && selectedTag === "All Articles" && !searchQuery}
                    isExpanded={activePostId === post.id}
                    hasAnyExpanded={activePostId !== null}
                    canHover={canHover}
                    reduceMotion={reduceMotion}
                    onHoverStart={(id) => setActivePostId(id)}
                    onHoverEnd={(id) =>
                      setActivePostId((prev) => (prev === id ? null : prev))
                    }
                    onToggleExpand={(id) =>
                      setActivePostId((prev) => (prev === id ? null : id))
                    }
                  />
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* ================= EDITORIAL ARCHIVE BAR ================= */}
        <div className="mt-10 pt-6 border-t border-brand-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-brand-muted">
          <span>
            {canHover
              ? "Place your cursor over any entry to expand its full dossier."
              : "Tap Expand to preview an article before opening."}
          </span>

          <Link
            to="/blog"
            onClick={() => sounds.playClick()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-subtle text-brand-text hover:border-brand-primary/50 hover:text-brand-primary transition group shrink-0"
          >
            <span>Explore Full Archive</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
