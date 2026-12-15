import { useState, useEffect, useMemo, useRef, isValidElement } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  Calendar,
  Clock,
  ArrowUpRight,
  Search,
  X,
  ArrowUpDown,
  BookOpen,
  User,
} from "lucide-react";
import { getStoredPosts } from "../data/posts";
import SectionWatermark from "./motion/SectionWatermark";
import { sounds } from "../utils/audio";

const DARK_MONO_VARS = {
  "--brand-primary": "#FFFFFF",
  "--brand-primary-rgb": "255, 255, 255",
  "--brand-accent": "#A3A3A3",
  "--brand-accent-rgb": "163, 163, 163",
  "--brand-bg": "#090909",
  "--brand-bg-rgb": "9, 9, 9",
  "--brand-surface": "#111111",
  "--brand-card": "#1E1E1E",
  "--brand-text": "#FFFFFF",
  "--brand-border": "rgba(255, 255, 255, 0.12)",
  "--brand-subtle": "#171717",
};

function formatPostDate(dateStr) {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function extractReactText(node) {
  if (!node) return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractReactText).join(" ");
  if (isValidElement(node) && node.props?.children) {
    return extractReactText(node.props.children);
  }
  return "";
}

function getPostBodySearchText(post) {
  if (!post) return "";
  if (post.contentString) return post.contentString;
  return extractReactText(post.content);
}

/**
 * Interactive 3D Cover Container for Featured Journal Feature:
 * Preserves original photography colors while giving subtle monochrome studio depth.
 */
function FeaturedArticleMedia({ src, alt, category }) {
  const reduceMotion = useReducedMotion();
  const frameRef = useRef(null);
  const sheenRef = useRef(null);
  const [isCoarse, setIsCoarse] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 140, damping: 24 });
  const sy = useSpring(my, { stiffness: 140, damping: 24 });

  const rotateX = useTransform(sy, [-0.5, 0.5], [4.5, -4.5]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-5.5, 5.5]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setIsCoarse(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  const enable3D = !reduceMotion && !isCoarse;

  const handleMouseMove = (e) => {
    if (!enable3D || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
    if (sheenRef.current) {
      sheenRef.current.style.setProperty("--jx", `${Math.round(e.clientX - rect.left)}px`);
      sheenRef.current.style.setProperty("--jy", `${Math.round(e.clientY - rect.top)}px`);
      sheenRef.current.style.opacity = "1";
    }
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
    if (sheenRef.current) sheenRef.current.style.opacity = "0";
  };

  return (
    <div
      ref={frameRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="perspective-[1200px] w-full"
    >
      <motion.div
        style={
          enable3D
            ? { rotateX, rotateY, transformStyle: "preserve-3d" }
            : undefined
        }
        className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#171717] border border-white/[0.12] shadow-[0_28px_72px_-24px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.08)] group-hover:border-white/30 transition-colors duration-300 will-change-transform"
      >
        {src ? (
          <img
            src={src}
            alt={alt}
            loading="eager"
            className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-700 ease-out"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#252525] to-[#111111] text-[#858585]">
            <BookOpen className="w-10 h-10" />
          </div>
        )}

        {enable3D && (
          <div
            ref={sheenRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
            style={{
              background:
                "radial-gradient(360px circle at var(--jx, 50%) var(--jy, 50%), rgba(212, 212, 212, 0.14), transparent 70%)",
            }}
          />
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/80 via-[#090909]/15 to-transparent" />

        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
          <span className="px-3 py-1 rounded-full bg-[#090909]/85 backdrop-blur-md border border-white/[0.16] text-[10px] font-mono uppercase tracking-[0.2em] text-white">
            01 // Featured Story
          </span>
          {category && (
            <span className="px-3 py-1 rounded-full bg-[#1E1E1E]/90 backdrop-blur-md border border-white/[0.12] text-[10px] font-mono uppercase tracking-[0.16em] text-[#D4D4D4]">
              {category}
            </span>
          )}
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Editorial Journal Story Card for Latest Stories Grid.
 */
function JournalStoryCard({ post, index, spanClass = "", wide = false, reduceMotion }) {
  const slug = post.slug || post.id;
  const category = post.category || post.tags?.[0] || "Engineering";
  const readTime = post.readTime || post.readingTimeText;
  const issueNum = String(index + 2).padStart(2, "0");

  return (
    <motion.article
      layout
      initial={reduceMotion ? false : { opacity: 0.15, y: 20, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.06 }}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.06, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`h-full ${spanClass}`}
    >
      <Link
        to={`/blog/${slug}`}
        onClick={() => sounds.playClick()}
        className={`group h-full rounded-3xl bg-[#1E1E1E] border border-white/[0.12] hover:border-white/30 overflow-hidden transition-[border-color,box-shadow] duration-300 shadow-[0_20px_54px_-24px_rgba(0,0,0,0.85)] ${
          wide
            ? "grid md:grid-cols-12 items-stretch"
            : "flex flex-col justify-between"
        }`}
      >
        {/* Cover Frame */}
        <div
          className={`relative overflow-hidden bg-[#111111] ${
            wide
              ? "md:col-span-6 aspect-[16/10] md:aspect-auto md:min-h-[270px] border-b md:border-b-0 md:border-r border-white/[0.10]"
              : "aspect-[16/10] border-b border-white/[0.10]"
          }`}
        >
          {post.cover ? (
            <img
              src={post.cover}
              alt={post.title}
              loading="lazy"
              className="w-full h-full object-cover object-center group-hover:scale-[1.045] transition-transform duration-700 ease-out"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#252525] to-[#111111] text-[#858585]">
              <BookOpen className="w-8 h-8" />
            </div>
          )}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/75 via-transparent to-transparent" />

          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
            <span className="px-2.5 py-1 rounded-full bg-[#090909]/85 backdrop-blur-md border border-white/[0.16] text-[10px] font-mono uppercase tracking-[0.16em] text-[#D4D4D4]">
              {issueNum} / {category}
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div
          className={`${
            wide ? "md:col-span-6 p-6 sm:p-7" : "p-5 sm:p-6 flex-1"
          } flex flex-col justify-between space-y-5`}
        >
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-[#858585]">
              <span className="inline-flex items-center gap-1.5 text-[#A3A3A3]">
                <Calendar className="w-3 h-3" />
                {formatPostDate(post.date)}
              </span>
              {readTime && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3 h-3 text-[#A3A3A3]" />
                  {readTime}
                </span>
              )}
            </div>

            <h4
              className={`${
                wide ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"
              } font-extrabold tracking-[-0.02em] leading-snug text-white group-hover:text-[#D4D4D4] transition-colors`}
            >
              {post.title}
            </h4>

            <p className="text-sm text-[#B3B3B3] leading-relaxed line-clamp-3">
              {post.excerpt}
            </p>
          </div>

          <div className="pt-4 border-t border-white/[0.10] flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.14em] text-white group-hover:text-[#D4D4D4] transition-colors">
              <span>Read Article</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>

            {post.tags?.length > 1 && (
              <span className="text-[10px] font-mono text-[#858585] truncate max-w-[140px]">
                #{post.tags[1]}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

export default function BlogSection({ isArchivePage = false }) {
  const reduceMotion = useReducedMotion();
  const [posts, setPosts] = useState(() => getStoredPosts());
  const [selectedCategory, setSelectedCategory] = useState("All Articles");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");

  useEffect(() => {
    const handleUpdate = () => setPosts(getStoredPosts());
    window.addEventListener("posts-updated", handleUpdate);
    return () => window.removeEventListener("posts-updated", handleUpdate);
  }, []);

  // Only show published articles publicly (hide drafts)
  const publishedPosts = useMemo(() => {
    return posts.filter((p) => p.published !== false && p.status !== "draft");
  }, [posts]);

  // Derive category filter pills & counts solely from actual published articles
  const categories = useMemo(() => {
    const counts = new Map();
    publishedPosts.forEach((p) => {
      const seen = new Set();
      if (p.category) seen.add(p.category);
      p.tags?.forEach((t) => seen.add(t));
      seen.forEach((label) => {
        counts.set(label, (counts.get(label) || 0) + 1);
      });
    });

    return [
      { label: "All Articles", count: publishedPosts.length },
      ...Array.from(counts.entries()).map(([label, count]) => ({
        label,
        count,
      })),
    ];
  }, [publishedPosts]);

  // Search (title, excerpt, category, tags, content) + filter + sort
  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = publishedPosts.filter((p) => {
      const matchCat =
        selectedCategory === "All Articles" ||
        p.category === selectedCategory ||
        p.tags?.includes(selectedCategory);

      const matchSearch =
        !q ||
        p.title?.toLowerCase().includes(q) ||
        p.excerpt?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q) ||
        p.tags?.some((t) => t.toLowerCase().includes(q)) ||
        getPostBodySearchText(p).toLowerCase().includes(q);

      return matchCat && matchSearch;
    });

    return [...list].sort((a, b) => {
      const da = new Date(a.date || 0).getTime();
      const db = new Date(b.date || 0).getTime();
      return sortOrder === "newest" ? db - da : da - db;
    });
  }, [publishedPosts, selectedCategory, searchQuery, sortOrder]);

  const featuredPost = filteredPosts[0] || null;
  const remainingPosts = filteredPosts.slice(1);

  const resetFilters = () => {
    sounds.playClick();
    setSelectedCategory("All Articles");
    setSearchQuery("");
  };

  return (
    <section
      id="blog"
      data-theme="dark"
      style={DARK_MONO_VARS}
      className="dark relative py-24 sm:py-32 lg:py-36 bg-[#090909] text-white overflow-hidden border-t border-white/[0.12]"
    >
      <SectionWatermark
        index="07"
        label="THE JOURNAL"
        sublabel="THOUGHTS • INSIGHTS • DISPATCHES"
        direction="ltr"
      />

      {/* Subtle Monochrome Editorial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 85% 15%, rgba(255, 255, 255, 0.05) 0%, rgba(163, 163, 163, 0.02) 45%, transparent 75%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* ================= 1. EDITORIAL JOURNAL HERO ================= */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 sm:mb-16">
          <div className="max-w-3xl space-y-5">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0.15, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.06 }}
              className="inline-flex items-center gap-3 text-xs font-mono tracking-[0.22em] uppercase text-[#D4D4D4]"
            >
              <span className="w-8 h-px bg-[#A3A3A3]" />
              <span>THOUGHTS · INSIGHTS · EXPERIENCES</span>
            </motion.div>

            <motion.h2
              initial={reduceMotion ? false : { opacity: 0.15, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.06 }}
              transition={{ delay: 0.05 }}
              className="text-[clamp(2.5rem,6vw,4.9rem)] font-black tracking-[-0.04em] leading-[0.94] text-white"
            >
              The{" "}
              <span className="editorial-cursive text-[#D4D4D4]">Journal.</span>
            </motion.h2>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0.15, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.06 }}
              transition={{ delay: 0.1 }}
              className="text-base sm:text-lg text-[#B3B3B3] leading-relaxed max-w-2xl"
            >
              Ideas, experiences, and practical insights on software
              development, technology, education, and building meaningful
              digital{" "}
              <span className="editorial-cursive text-white">experiences.</span>
            </motion.p>
          </div>

          {/* Publication Meta + Search & Sort Controls */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0.15, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.06 }}
            transition={{ delay: 0.12 }}
            className="flex flex-col items-start lg:items-end gap-4 shrink-0"
          >
            <div className="flex items-center gap-4 text-xs font-mono text-[#858585]">
              <span>
                Published Issues:{" "}
                <strong className="text-white tabular-nums">
                  {String(publishedPosts.length).padStart(2, "0")}
                </strong>
              </span>
              <span className="w-8 h-px bg-[#A3A3A3]/60 hidden sm:inline-block" />
              <span className="hidden sm:inline text-[10px] uppercase tracking-[0.2em] text-[#A3A3A3]">
                Edition 2026
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#858585]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles & topics..."
                  aria-label="Search articles"
                  className="w-full pl-9 pr-8 py-2.5 rounded-full bg-[#171717] border border-white/[0.12] text-xs font-mono text-white placeholder-[#858585] focus:outline-none focus:border-white/40 transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear article search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#858585] hover:text-white transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#171717] border border-white/[0.12] text-xs font-mono text-white">
                <ArrowUpDown className="w-3.5 h-3.5 text-[#A3A3A3] shrink-0" />
                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  aria-label="Sort articles"
                  className="bg-transparent focus:outline-none cursor-pointer text-white"
                >
                  <option value="newest" className="bg-[#111111] text-white">
                    Newest First
                  </option>
                  <option value="oldest" className="bg-[#111111] text-white">
                    Oldest First
                  </option>
                </select>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ================= 2. CATEGORY FILTERS ================= */}
        <div className="mb-12 sm:mb-14 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/[0.12]">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map(({ label, count }) => {
              const isActive = selectedCategory === label;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    sounds.playClick();
                    setSelectedCategory(label);
                  }}
                  className={`relative inline-flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-mono whitespace-nowrap transition-colors border focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
                    isActive
                      ? "text-[#090909] font-bold border-transparent"
                      : "text-[#B3B3B3] border-white/[0.10] bg-[#111111] hover:text-white hover:border-white/25"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="journalFilterPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-white -z-0 shadow-md"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                  <span
                    className={`relative z-10 text-[10px] tabular-nums ${
                      isActive ? "text-[#090909]/70" : "text-[#858585]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 text-xs font-mono text-[#858585] tabular-nums">
            <span>
              Showing{" "}
              <strong className="text-white">{filteredPosts.length}</strong> of{" "}
              <strong className="text-[#D4D4D4]">
                {publishedPosts.length}
              </strong>{" "}
              {publishedPosts.length === 1 ? "article" : "articles"}
            </span>

            {(selectedCategory !== "All Articles" || searchQuery) && (
              <button
                type="button"
                onClick={resetFilters}
                className="px-3 py-1 rounded-full bg-[#171717] border border-white/[0.12] hover:border-white/35 text-[11px] text-[#D4D4D4] hover:text-white transition-colors"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* ================= 3. JOURNAL SHOWCASE & STORIES GRID ================= */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedCategory}::${searchQuery}::${sortOrder}`}
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="space-y-16 sm:space-y-20"
          >
            {filteredPosts.length === 0 ? (
              <div className="py-16 px-6 text-center rounded-3xl border border-white/[0.12] bg-[#111111] space-y-4">
                <p className="text-sm font-mono text-[#B3B3B3]">
                  No articles match{" "}
                  {searchQuery ? (
                    <span className="text-white">
                      &ldquo;{searchQuery}&rdquo;
                    </span>
                  ) : (
                    "the selected category"
                  )}
                  .
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#090909] hover:bg-[#D4D4D4] text-xs font-mono font-bold uppercase tracking-[0.14em] transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <>
                {/* ---------- 01 — FEATURED ARTICLE ---------- */}
                {featuredPost && (
                  <motion.article
                    initial={
                      reduceMotion ? false : { opacity: 0.18, y: 20, scale: 0.99 }
                    }
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: false, amount: 0.06 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      to={`/blog/${featuredPost.slug || featuredPost.id}`}
                      onClick={() => sounds.playClick()}
                      className="group grid lg:grid-cols-12 gap-8 lg:gap-12 items-center p-5 sm:p-8 lg:p-10 rounded-3xl bg-[#111111] border border-white/[0.12] hover:border-white/30 shadow-[0_28px_80px_-32px_rgba(0,0,0,0.9)] transition-colors duration-300"
                    >
                      <div className="lg:col-span-7">
                        <FeaturedArticleMedia
                          src={featuredPost.cover}
                          alt={featuredPost.title}
                          category={
                            featuredPost.category || featuredPost.tags?.[0]
                          }
                        />
                      </div>

                      <div className="lg:col-span-5 space-y-5">
                        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#858585]">
                          <span className="px-2.5 py-0.5 rounded-full bg-[#252525] border border-white/[0.12] text-[#D4D4D4]">
                            {featuredPost.category ||
                              featuredPost.tags?.[0] ||
                              "Engineering"}
                          </span>
                          {featuredPost.date && (
                            <span className="inline-flex items-center gap-1.5 text-[#A3A3A3]">
                              <Calendar className="w-3.5 h-3.5" />
                              {formatPostDate(featuredPost.date)}
                            </span>
                          )}
                          {(featuredPost.readTime ||
                            featuredPost.readingTimeText) && (
                            <span className="inline-flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5 text-[#A3A3A3]" />
                              {featuredPost.readTime ||
                                featuredPost.readingTimeText}
                            </span>
                          )}
                        </div>

                        <h3 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-black tracking-[-0.03em] leading-[1.08] text-white group-hover:text-[#D4D4D4] transition-colors">
                          {featuredPost.title}
                        </h3>

                        <p className="text-sm sm:text-[15px] text-[#B3B3B3] leading-relaxed">
                          {featuredPost.excerpt}
                        </p>

                        <div className="flex items-center gap-2.5 text-xs font-mono text-[#A3A3A3]">
                          <User className="w-3.5 h-3.5 text-[#858585]" />
                          <span>
                            By{" "}
                            <strong className="text-white font-semibold">
                              {featuredPost.author || "Tristan Jorge Cuartero"}
                            </strong>
                          </span>
                        </div>

                        {featuredPost.tags?.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {featuredPost.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2.5 py-0.5 rounded-full bg-[#171717] border border-white/[0.10] text-[10px] font-mono text-[#A3A3A3]"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="pt-4 border-t border-white/[0.10] flex items-center justify-between gap-4">
                          <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#090909] group-hover:bg-[#D4D4D4] text-xs font-mono font-bold uppercase tracking-[0.14em] transition-colors">
                            <span>Read Article</span>
                            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </motion.article>
                )}

                {/* ---------- 02 — LATEST STORIES ---------- */}
                {remainingPosts.length > 0 && (
                  <div className="space-y-8 sm:space-y-10">
                    <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-white/[0.10]">
                      <div className="space-y-2">
                        <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#A3A3A3]">
                          02 — Journal Collection
                        </div>
                        <h3 className="text-2xl sm:text-4xl font-black tracking-[-0.03em] text-white">
                          Latest{" "}
                          <span className="editorial-cursive text-[#D4D4D4]">
                            Stories
                          </span>
                        </h3>
                      </div>

                      <span className="text-xs font-mono text-[#858585] tabular-nums">
                        {String(remainingPosts.length).padStart(2, "0")}{" "}
                        {remainingPosts.length === 1 ? "story" : "stories"}
                      </span>
                    </div>

                    <div
                      className={`grid gap-6 lg:gap-7 ${
                        remainingPosts.length === 1
                          ? "grid-cols-1"
                          : remainingPosts.length === 2 ||
                              remainingPosts.length === 4
                            ? "grid-cols-1 md:grid-cols-2"
                            : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                      }`}
                    >
                      {remainingPosts.map((post, idx) => (
                        <JournalStoryCard
                          key={post.id}
                          post={post}
                          index={idx}
                          wide={remainingPosts.length === 1}
                          reduceMotion={reduceMotion}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </motion.div>
        </AnimatePresence>

        {/* ================= 4. JOURNAL FOOTER BAR ================= */}
        {!isArchivePage && (
          <div className="mt-14 pt-6 border-t border-white/[0.12] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-[#858585]">
            <span>
              Technical essays authored by Tristan Jorge Cuartero — IT Educator
              &amp; Software Developer.
            </span>

            <Link
              to="/blog"
              onClick={() => sounds.playClick()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#171717] border border-white/[0.14] text-white hover:bg-[#252525] hover:border-white/35 transition-colors group shrink-0"
            >
              <span>Browse Full Journal Archive</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
