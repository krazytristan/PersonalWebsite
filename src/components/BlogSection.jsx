import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Calendar,
  Clock,
  ArrowUpRight,
  Search,
  X,
  ArrowUpDown,
} from "lucide-react";
import { getStoredPosts } from "../data/posts";
import { ImageReveal } from "./MotionPrimitives";
import SectionWatermark from "./motion/SectionWatermark";
import { sounds } from "../utils/audio";

export default function BlogSection() {
  const reduceMotion = useReducedMotion();
  const [posts, setPosts] = useState(() => getStoredPosts());
  const [selectedTag, setSelectedTag] = useState("All Articles");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("newest"); // "newest" | "oldest"

  useEffect(() => {
    const handleUpdate = () => setPosts(getStoredPosts());
    window.addEventListener("posts-updated", handleUpdate);
    return () => window.removeEventListener("posts-updated", handleUpdate);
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

  const featuredPost = filteredPosts[0];
  const gridPosts = filteredPosts.slice(1);

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    return new Date(dateStr).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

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

      {/* Subtle Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 right-[-10%] w-[520px] h-[520px] rounded-full blur-[160px]"
        style={{ background: "rgba(59, 130, 246, 0.08)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* ================= SECTION INTRODUCTION ================= */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-16">
          <div className="max-w-3xl space-y-4">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              className="text-xs font-mono tracking-[0.22em] uppercase text-brand-primary"
            >
              07 / THOUGHTS &amp; INSIGHTS
            </motion.div>

            <motion.h2
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.06 }}
              className="text-[clamp(2.25rem,5.2vw,4.35rem)] font-black tracking-[-0.035em] leading-[0.98] text-brand-text"
            >
              Ideas, Insights &amp;{" "}
              <span className="gradient-brand editorial-cursive">
                Perspectives.
              </span>
            </motion.h2>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.12 }}
              className="text-base sm:text-lg text-brand-muted leading-relaxed max-w-2xl"
            >
              A collection of thoughts, lessons, technical explorations, and experiences from my journey in technology, software engineering, and{" "}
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
                <option value="newest" className="bg-brand-surface text-brand-text">
                  Newest First
                </option>
                <option value="oldest" className="bg-brand-surface text-brand-text">
                  Oldest First
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* ================= CATEGORY FILTERS ================= */}
        <div className="mb-12 flex items-center justify-between gap-4 pb-6 border-b border-brand-border">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {allCategories.map((cat) => {
              const isActive = selectedTag === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    sounds.playClick();
                    setSelectedTag(cat);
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
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-brand-primary/15 border border-brand-primary/40 -z-0"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          <span className="hidden sm:inline text-xs font-mono text-brand-muted tabular-nums shrink-0">
            {filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"}
          </span>
        </div>

        {/* ================= ARTICLES CONTENT ================= */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedTag + searchQuery + sortOrder}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.26 }}
            className="space-y-14"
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
                  className="px-4 py-2 rounded-full border border-white/15 hover:border-brand-primary text-xs font-mono text-brand-text transition"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <>
                {/* 1. FEATURED ARTICLE (ASYMMETRIC EDITORIAL LAYOUT) */}
                {featuredPost && (
                  <Link
                    to={`/blog/${featuredPost.slug || featuredPost.id}`}
                    onClick={() => sounds.playClick()}
                    className="group grid lg:grid-cols-12 gap-8 lg:gap-12 items-center p-5 sm:p-8 rounded-3xl bg-brand-card border border-brand-border hover:border-brand-primary/40 transition-colors"
                  >
                    <ImageReveal className="lg:col-span-7 relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#111116] border border-brand-border">
                      {featuredPost.cover ? (
                        <img
                          src={featuredPost.cover}
                          alt={featuredPost.title}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[var(--brand-primary)]/40 to-zinc-900" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/80 via-transparent to-transparent pointer-events-none" />
                      <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[11px] font-mono text-brand-primary">
                        FEATURED ARTICLE
                      </span>
                    </ImageReveal>

                    <div className="lg:col-span-5 space-y-4">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-brand-primary">
                        <span>{featuredPost.tags?.[0] || "Engineering"}</span>
                        <span className="text-zinc-600">•</span>
                        <span className="text-brand-muted flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {formatDate(featuredPost.date)}
                        </span>
                        {(featuredPost.readTime || featuredPost.readingTimeText) && (
                          <>
                            <span className="text-zinc-600">•</span>
                            <span className="text-brand-muted flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" />
                              {featuredPost.readTime || featuredPost.readingTimeText}
                            </span>
                          </>
                        )}
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-text group-hover:text-brand-primary transition-colors leading-snug">
                        {featuredPost.title}
                      </h3>

                      <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
                        {featuredPost.excerpt}
                      </p>

                      <div className="pt-3 inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-brand-text group-hover:text-brand-primary transition">
                        <span>Read Article</span>
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>
                  </Link>
                )}

                {/* 2. BLOG ARTICLE GRID */}
                {gridPosts.length > 0 && (
                  <div className="grid md:grid-cols-2 gap-8">
                    {gridPosts.map((post, idx) => (
                      <motion.div
                        key={post.id}
                        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.45, delay: idx * 0.06 }}
                      >
                        <Link
                          to={`/blog/${post.slug || post.id}`}
                          onClick={() => sounds.playClick()}
                          className="group h-full rounded-2xl bg-brand-card border border-brand-border hover:border-brand-primary/40 overflow-hidden flex flex-col transition-all"
                        >
                          <div className="relative aspect-[16/9] overflow-hidden bg-[#111116] border-b border-brand-border">
                            {post.cover ? (
                              <img
                                src={post.cover}
                                alt={post.title}
                                loading="lazy"
                                className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                              />
                            ) : (
                              <div className="w-full h-full bg-gradient-to-br from-[var(--brand-primary)]/30 to-zinc-900" />
                            )}
                            <div className="absolute top-3.5 left-3.5">
                              <span className="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[10px] font-mono text-brand-text uppercase">
                                {post.tags?.[0] || "Article"}
                              </span>
                            </div>
                          </div>

                          <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                            <div className="space-y-3">
                              <div className="flex items-center gap-3 text-[11px] font-mono text-brand-muted">
                                <span className="flex items-center gap-1">
                                  <Calendar className="w-3 h-3 text-brand-primary" />
                                  {formatDate(post.date)}
                                </span>
                                {(post.readTime || post.readingTimeText) && (
                                  <span className="flex items-center gap-1">
                                    <Clock className="w-3 h-3 text-brand-primary" />
                                    {post.readTime || post.readingTimeText}
                                  </span>
                                )}
                              </div>

                              <h3 className="text-xl font-bold text-brand-text group-hover:text-brand-primary transition-colors leading-snug">
                                {post.title}
                              </h3>

                              <p className="text-sm text-brand-muted leading-relaxed line-clamp-3">
                                {post.excerpt}
                              </p>
                            </div>

                            <div className="pt-4 border-t border-brand-border flex items-center justify-between text-xs font-mono font-semibold text-brand-primary group-hover:text-brand-text transition">
                              <span>Read Article</span>
                              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </div>
                          </div>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                )}
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
