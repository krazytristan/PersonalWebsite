import { useState, useEffect, useMemo, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowUp,
  ArrowUpRight,
  Calendar,
  Clock,
  Share2,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  List,
  BookOpen,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";
import SEO from "../components/SEO";
import CommandPalette from "../components/CommandPalette";
import Modal from "../components/ui/Modal";
import ResumeViewer from "../components/ResumeViewer";
import CursiveLastWord from "../components/ui/CursiveLastWord";
import SectionWatermark from "../components/motion/SectionWatermark";
import { getPost, getStoredPosts } from "../data/posts";
import { sounds } from "../utils/audio";

const DARK_MONO_VARS = {
  "--brand-primary": "#FFFFFF",
  "--brand-primary-rgb": "255, 255, 255",
  "--brand-on-primary": "#090909",
  "--brand-accent": "#A3A3A3",
  "--brand-accent-rgb": "163, 163, 163",
  "--brand-cyan": "#D4D4D4",
  "--brand-bg": "#090909",
  "--brand-bg-rgb": "9, 9, 9",
  "--brand-surface": "#111111",
  "--brand-card": "#1E1E1E",
  "--brand-text": "#FFFFFF",
  "--brand-text-secondary": "#B3B3B3",
  "--brand-muted": "#858585",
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

function estimateReadingTime(text = "") {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.round(words / 200));
  return `${mins} min read`;
}

function renderInlineMarkdown(text = "") {
  const tokenRegex = /(\[[^\]]+\]\([^)]+\)|`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  const parts = String(text).split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;
    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 rounded bg-[#1E1E1E] border border-white/[0.12] text-[#D4D4D4] font-mono text-[0.88em]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("**") && part.endsWith("**") && part.length >= 4) {
      return (
        <strong key={idx} className="font-bold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length >= 2) {
      return (
        <em key={idx} className="italic text-[#D4D4D4]">
          {part.slice(1, -1)}
        </em>
      );
    }
    const linkMatch = /^\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[^)\s]*)\)$/.exec(part);
    if (linkMatch) {
      const isExternal = linkMatch[2].startsWith("http");
      return (
        <a
          key={idx}
          href={linkMatch[2]}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="text-white underline underline-offset-4 hover:text-[#D4D4D4] transition-colors"
        >
          {linkMatch[1]}
        </a>
      );
    }
    return part;
  });
}

/**
 * Lightweight structured renderer for CMS plain-text / markdown-lite contentString:
 * Supports headings (# / ## / ###), > blockquotes, fenced ```code``` blocks,
 * ordered & bullet lists, images with captions (![caption](url)), pipe tables, and inline styling.
 */
function RichCmsContent({ text }) {
  if (!text) return null;

  const segments = [];
  const codeBlockRegex = /```([\w-]*)\n([\s\S]*?)```/g;
  let lastIndex = 0;
  let match;

  while ((match = codeBlockRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        type: "prose",
        value: text.slice(lastIndex, match.index),
      });
    }
    segments.push({
      type: "code",
      lang: match[1] || "code",
      value: match[2].trimEnd(),
    });
    lastIndex = codeBlockRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    segments.push({ type: "prose", value: text.slice(lastIndex) });
  }

  return (
    <div className="space-y-6">
      {segments.map((seg, sIdx) => {
        if (seg.type === "code") {
          return (
            <div
              key={sIdx}
              className="rounded-2xl overflow-hidden bg-[#090909] border border-white/[0.12]"
            >
              <div className="px-4 py-2 bg-[#171717] border-b border-white/[0.10] text-[10px] font-mono uppercase tracking-[0.2em] text-[#858585]">
                {seg.lang}
              </div>
              <pre className="p-4 sm:p-5 overflow-x-auto text-xs sm:text-sm font-mono text-[#D4D4D4] leading-relaxed">
                <code>{seg.value}</code>
              </pre>
            </div>
          );
        }

        const blocks = seg.value
          .split(/\n{2,}/)
          .map((b) => b.trim())
          .filter(Boolean);

        return blocks.map((block, bIdx) => {
          const key = `${sIdx}-${bIdx}`;
          if (block.startsWith("### ")) {
            return (
              <h4 key={key} className="text-lg sm:text-xl font-bold text-white pt-3">
                {renderInlineMarkdown(block.replace(/^###\s+/, ""))}
              </h4>
            );
          }
          if (block.startsWith("## ")) {
            return (
              <h3 key={key} className="text-xl sm:text-2xl font-extrabold text-white pt-4">
                {renderInlineMarkdown(block.replace(/^##\s+/, ""))}
              </h3>
            );
          }
          if (block.startsWith("# ")) {
            return (
              <h2 key={key} className="text-2xl sm:text-3xl font-black text-white pt-4">
                {renderInlineMarkdown(block.replace(/^#\s+/, ""))}
              </h2>
            );
          }
          if (block.startsWith("> ")) {
            return (
              <blockquote
                key={key}
                className="pl-5 py-3 border-l-2 border-white/40 text-sm sm:text-base italic text-[#D4D4D4] bg-[#171717]/70 rounded-r-xl pr-4"
              >
                {renderInlineMarkdown(block.replace(/^>\s+/gm, ""))}
              </blockquote>
            );
          }

          const imageMatch = /^!\[([^\]]*)\]\(([^)\s]+)\)$/.exec(block);
          if (imageMatch) {
            return (
              <figure
                key={key}
                className="rounded-2xl overflow-hidden bg-[#090909] border border-white/[0.12]"
              >
                <img
                  src={imageMatch[2]}
                  alt={imageMatch[1] || "Article illustration"}
                  className="w-full h-auto max-h-[460px] object-cover"
                />
                {imageMatch[1] && (
                  <figcaption className="px-4 py-2.5 text-xs font-mono text-[#858585] border-t border-white/[0.08] bg-[#111111]">
                    {imageMatch[1]}
                  </figcaption>
                )}
              </figure>
            );
          }

          const lines = block.split("\n");
          if (lines.every((l) => /^[-*]\s+/.test(l.trim()))) {
            return (
              <ul key={key} className="space-y-2 pl-5 list-disc text-[#B3B3B3]">
                {lines.map((l, lIdx) => (
                  <li key={lIdx} className="leading-relaxed">
                    {renderInlineMarkdown(l.trim().replace(/^[-*]\s+/, ""))}
                  </li>
                ))}
              </ul>
            );
          }

          if (lines.every((l) => /^\d+\.\s+/.test(l.trim()))) {
            return (
              <ol key={key} className="space-y-2 pl-5 list-decimal text-[#B3B3B3]">
                {lines.map((l, lIdx) => (
                  <li key={lIdx} className="leading-relaxed">
                    {renderInlineMarkdown(l.trim().replace(/^\d+\.\s+/, ""))}
                  </li>
                ))}
              </ol>
            );
          }

          if (
            lines.length >= 2 &&
            lines[0].trim().startsWith("|") &&
            /^\|[\s:|-]+\|?$/.test(lines[1].trim())
          ) {
            const parseRow = (row) =>
              row
                .trim()
                .replace(/^\|/, "")
                .replace(/\|$/, "")
                .split("|")
                .map((c) => c.trim());
            const headers = parseRow(lines[0]);
            const rows = lines.slice(2).map(parseRow);
            return (
              <div key={key} className="overflow-x-auto rounded-2xl border border-white/[0.12] bg-[#090909]">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#171717] border-b border-white/[0.12]">
                      {headers.map((h, hIdx) => (
                        <th key={hIdx} className="p-3 text-left font-mono text-xs uppercase tracking-wider text-white">
                          {renderInlineMarkdown(h)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.08]">
                    {rows.map((cols, rIdx) => (
                      <tr key={rIdx}>
                        {cols.map((cell, cIdx) => (
                          <td key={cIdx} className="p-3 text-[#B3B3B3]">
                            {renderInlineMarkdown(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          }

          return (
            <p key={key} className="text-[#B3B3B3] leading-[1.85] whitespace-pre-line">
              {renderInlineMarkdown(block)}
            </p>
          );
        });
      })}
    </div>
  );
}

export default function PostPage() {
  const { slug } = useParams();
  const reduceMotion = useReducedMotion();
  const contentRef = useRef(null);

  const [resumeOpen, setResumeOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [copiedAction, setCopiedAction] = useState(null); // "copy" | "share" | null
  const [tocItems, setTocItems] = useState([]);
  const [allPosts, setAllPosts] = useState(() => getStoredPosts());

  const { scrollYProgress } = useScroll();
  const readingScaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onUpdate = () => setAllPosts(getStoredPosts());
    window.addEventListener("posts-updated", onUpdate);
    return () => window.removeEventListener("posts-updated", onUpdate);
  }, []);

  const publishedPosts = useMemo(() => {
    return allPosts.filter((p) => p.published !== false && p.status !== "draft");
  }, [allPosts]);

  const post =
    publishedPosts.find((p) => p.slug === slug || p.id === slug) ||
    allPosts.find((p) => p.slug === slug || p.id === slug) ||
    getPost(slug);

  const currentPublishedIdx = post
    ? publishedPosts.findIndex((p) => p.id === post.id || p.slug === post.slug)
    : -1;
  const prevPost =
    currentPublishedIdx > 0 ? publishedPosts[currentPublishedIdx - 1] : null;
  const nextPost =
    currentPublishedIdx >= 0 && currentPublishedIdx < publishedPosts.length - 1
      ? publishedPosts[currentPublishedIdx + 1]
      : null;

  // Score related articles cleanly by shared category/tags, strictly excluding active article
  const relatedPosts = useMemo(() => {
    if (!post) return publishedPosts.slice(0, 2);
    const activeTags = new Set(post.tags || []);
    return publishedPosts
      .filter((p) => p.id !== post.id && p.slug !== post.slug)
      .map((candidate) => {
        let score = 0;
        if (post.category && candidate.category === post.category) score += 3;
        (candidate.tags || []).forEach((t) => {
          if (activeTags.has(t)) score += 1;
        });
        return { post: candidate, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 2)
      .map((item) => item.post);
  }, [publishedPosts, post]);

  // Extract sticky TOC headings from rendered article body dynamically
  useEffect(() => {
    const root = contentRef.current;
    if (!root) {
      setTocItems([]);
      return;
    }

    const headings = Array.from(root.querySelectorAll("h2, h3, h4"));
    const mapped = headings
      .map((el, idx) => {
        const label = el.textContent?.trim();
        if (!label) return null;
        const anchorId = `section-${idx + 1}`;
        el.id = anchorId;
        el.classList.add("scroll-mt-28");
        return { id: anchorId, label };
      })
      .filter(Boolean);

    setTocItems(mapped);
  }, [post?.id, post?.slug, post?.contentString, post?.content]);

  const title =
    post?.title ||
    slug
      ?.split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ") ||
    "Untitled Article";

  const primaryCategory = post?.category || post?.tags?.[0] || "Journal";
  const readTime =
    post?.readTime ||
    post?.readingTimeText ||
    estimateReadingTime(post?.contentString || post?.excerpt || "");

  const copyTimerRef = useRef(null);

  const scheduleActionReset = () => {
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopiedAction(null), 2200);
  };

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const copyCurrentUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      return true;
    } catch {
      try {
        const area = document.createElement("textarea");
        area.value = window.location.href;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        document.body.removeChild(area);
        return true;
      } catch {
        return false;
      }
    }
  };

  const handleCopyLink = async () => {
    const ok = await copyCurrentUrl();
    if (ok) {
      sounds.playSuccess();
      setCopiedAction("copy");
      scheduleActionReset();
    }
  };

  const handleShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title,
          text: post?.excerpt || title,
          url: window.location.href,
        });
        sounds.playSuccess();
        setCopiedAction("share");
        scheduleActionReset();
        return;
      } catch {
        // fallback to clipboard copy if native share unavailable or cancelled
      }
    }
    const ok = await copyCurrentUrl();
    if (ok) {
      sounds.playSuccess();
      setCopiedAction("share");
      scheduleActionReset();
    }
  };

  const scrollToTop = () => {
    sounds.playPop();
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  const hasToc = tocItems.length >= 2;

  return (
    <div
      data-theme="dark"
      style={DARK_MONO_VARS}
      className="dark relative min-h-screen bg-transparent text-white overflow-x-clip flex flex-col"
    >
      <SEO
        title={`${title} — The Journal | Tristan Jorge Cuartero`}
        description={
          post?.excerpt ||
          "Technical field notes, engineering architecture, and perspectives."
        }
      />

      {/* Reading Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: readingScaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] z-[999] origin-left bg-gradient-to-r from-[#A3A3A3] via-white to-[#D4D4D4]"
      />

      <Navbar
        onResume={() => setResumeOpen(true)}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main className="relative z-10 pt-24 sm:pt-32 pb-24 flex-1">
        <SectionWatermark
          index="07"
          label="ESSAY"
          sublabel={primaryCategory}
          direction="ltr"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Navigation & Share / Copy Bar */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/blog"
              onClick={() => sounds.playClick()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#171717] border border-white/[0.12] text-xs font-mono text-[#B3B3B3] hover:text-white hover:border-white/35 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Journal</span>
            </Link>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#171717] border border-white/[0.12] hover:border-white/35 text-xs font-mono text-[#D4D4D4] hover:text-white transition-colors"
              >
                {copiedAction === "copy" ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-white" />
                    <span className="text-white">Copied Link</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#A3A3A3]" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#090909] hover:bg-[#D4D4D4] text-xs font-mono font-bold transition-colors"
              >
                {copiedAction === "share" ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Shared!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Share Article</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Editorial Article Header */}
          <motion.header
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl mx-auto mb-10 sm:mb-12 space-y-6"
          >
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
              {(post?.published === false || post?.status === "draft") && (
                <span className="px-3 py-1 rounded-full bg-white text-[#090909] font-bold uppercase tracking-[0.16em]">
                  Draft Preview
                </span>
              )}
              <span className="px-3 py-1 rounded-full bg-[#252525] border border-white/[0.14] text-white uppercase tracking-[0.16em]">
                {primaryCategory}
              </span>
              {post?.tags?.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-full bg-[#111111] border border-white/[0.10] text-[11px] text-[#A3A3A3]"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <h1 className="text-[clamp(2.1rem,5vw,3.9rem)] font-black tracking-[-0.035em] leading-[1.04] text-white">
              <CursiveLastWord text={title} />
            </h1>

            {post?.excerpt && (
              <p className="text-base sm:text-xl text-[#B3B3B3] leading-relaxed">
                <CursiveLastWord
                  text={post.excerpt}
                  className="text-white"
                />
              </p>
            )}

            {/* Author Byline & Publication Telemetry */}
            <div className="pt-5 border-t border-white/[0.12] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full bg-[#1E1E1E] border border-white/[0.16] text-white font-mono font-bold text-xs flex items-center justify-center">
                  TJC
                </div>
                <div>
                  <div className="text-sm font-bold text-white">
                    {post?.author || "Tristan Jorge Cuartero"}
                  </div>
                  <div className="text-xs font-mono text-[#858585]">
                    {post?.authorRole || "IT Educator & Software Developer"}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#A3A3A3]">
                {post?.date && (
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#858585]" />
                    {formatPostDate(post.date)}
                  </span>
                )}
                {readTime && (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#858585]" />
                    {readTime}
                  </span>
                )}
              </div>
            </div>
          </motion.header>

          {/* Featured Editorial Cover Banner */}
          {post?.cover && (
            <figure className="max-w-5xl mx-auto mb-12 sm:mb-16 space-y-2.5">
              <div className="relative aspect-[16/9] sm:aspect-[21/9] rounded-3xl overflow-hidden bg-[#111111] border border-white/[0.12] shadow-[0_28px_80px_-30px_rgba(0,0,0,0.9)]">
                <img
                  src={post.cover}
                  alt={post.coverAlt || title}
                  className="w-full h-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/45 via-transparent to-transparent" />
              </div>
              {post.coverCaption && (
                <figcaption className="text-center text-xs font-mono text-[#858585]">
                  {post.coverCaption}
                </figcaption>
              )}
            </figure>
          )}

          {/* Reading Body: Sticky TOC (when headings exist) + Comfortable Long-Form Prose */}
          <div
            className={
              hasToc
                ? "grid lg:grid-cols-12 gap-8 lg:gap-12 items-start"
                : "max-w-3xl mx-auto"
            }
          >
            {hasToc && (
              <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
                <div className="p-5 sm:p-6 rounded-2xl bg-[#111111]/78 backdrop-blur-md border border-white/[0.12] space-y-4">
                  <div className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#D4D4D4] flex items-center gap-2">
                    <List className="w-3.5 h-3.5 text-[#A3A3A3]" />
                    <span>In This Article</span>
                  </div>

                  <nav className="space-y-1.5" aria-label="Article table of contents">
                    {tocItems.map((item, idx) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className="flex items-start gap-2.5 px-3 py-2 rounded-xl text-xs font-mono text-[#858585] hover:text-white hover:bg-[#1E1E1E] transition-colors leading-snug"
                      >
                        <span className="text-[#D4D4D4]/60 shrink-0 tabular-nums">
                          {String(idx + 1).padStart(2, "0")}.
                        </span>
                        <span>{item.label}</span>
                      </a>
                    ))}
                  </nav>

                  <div className="pt-4 border-t border-white/[0.10] flex items-center justify-between gap-2 text-[11px] font-mono text-[#858585]">
                    <button
                      type="button"
                      onClick={scrollToTop}
                      className="inline-flex items-center gap-1.5 text-[#D4D4D4] hover:text-white transition-colors"
                    >
                      <ArrowUp className="w-3 h-3" />
                      <span>Back to Top</span>
                    </button>
                    <span>{readTime}</span>
                  </div>
                </div>
              </aside>
            )}

            {/* Main Prose Column */}
            <article className={`${hasToc ? "lg:col-span-8" : ""} space-y-10 min-w-0`}>
              <motion.div
                ref={contentRef}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08, duration: 0.45 }}
                className="p-6 sm:p-10 rounded-3xl bg-[#111111]/78 backdrop-blur-md border border-white/[0.12] text-white text-[15px] sm:text-[17px] leading-[1.82] [&_h2]:text-white [&_h2]:text-2xl [&_h2]:sm:text-3xl [&_h2]:font-black [&_h2]:tracking-tight [&_h2]:mt-8 [&_h3]:text-white [&_h3]:text-xl [&_h3]:font-bold [&_h3]:mt-6 [&_h4]:text-white [&_h4]:text-lg [&_h4]:font-bold [&_h4]:mt-6 [&_p]:text-[#B3B3B3] [&_a]:text-white [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-[#D4D4D4] [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_li]:text-[#B3B3B3] [&_blockquote]:border-l-2 [&_blockquote]:border-white/40 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-[#D4D4D4] [&_pre]:rounded-2xl [&_pre]:bg-[#090909] [&_pre]:border [&_pre]:border-white/[0.12] [&_pre]:p-4 [&_pre]:overflow-x-auto [&_table]:w-full [&_table]:border-collapse [&_th]:border-b [&_th]:border-white/20 [&_th]:p-2 [&_th]:text-left [&_td]:border-b [&_td]:border-white/10 [&_td]:p-2"
              >
                {post?.contentString ? (
                  <RichCmsContent text={post.contentString} />
                ) : post?.content ? (
                  post.content
                ) : post?.excerpt ? (
                  <p>{post.excerpt}</p>
                ) : (
                  <p>
                    Technical writing by Tristan Jorge Cuartero on software
                    architecture, civic technology, and engineering education.
                  </p>
                )}
              </motion.div>

              {/* Editorial Summary Highlight Box */}
              {post?.excerpt && (
                <div className="p-6 rounded-2xl bg-[#171717] border border-white/[0.12] space-y-2">
                  <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#A3A3A3]">
                    Editorial Takeaway
                  </div>
                  <p className="text-sm sm:text-base italic text-[#D4D4D4] leading-relaxed">
                    &ldquo;{post.excerpt}&rdquo;
                  </p>
                </div>
              )}

              {/* End-of-Article Actions (Share, Copy Link, Back to Top) */}
              <div className="py-5 border-y border-white/[0.12] flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleShare}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#090909] hover:bg-[#D4D4D4] text-xs font-mono font-bold transition-colors"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>
                      {copiedAction === "share" ? "Shared!" : "Share Article"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#171717] border border-white/[0.14] hover:border-white/35 text-xs font-mono text-[#D4D4D4] hover:text-white transition-colors"
                  >
                    {copiedAction === "copy" ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-white" />
                        <span>Copied Link</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#A3A3A3]" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={scrollToTop}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A3A3A3] hover:text-white transition-colors"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                  <span>Back to Top</span>
                </button>
              </div>

              {/* Previous / Next Article Navigation */}
              {(prevPost || nextPost) && (
                <div className="grid sm:grid-cols-2 gap-4">
                  {prevPost ? (
                    <Link
                      to={`/blog/${prevPost.slug || prevPost.id}`}
                      onClick={() => sounds.playClick()}
                      className="p-5 rounded-2xl bg-[#111111] border border-white/[0.12] hover:border-white/35 transition-colors flex items-center gap-3.5 group"
                    >
                      <ChevronLeft className="w-5 h-5 text-[#A3A3A3] group-hover:text-white group-hover:-translate-x-1 transition-all shrink-0" />
                      <div className="min-w-0">
                        <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#858585]">
                          Previous Article
                        </div>
                        <div className="text-sm font-bold text-white truncate mt-0.5">
                          {prevPost.title}
                        </div>
                      </div>
                    </Link>
                  ) : (
                    <div />
                  )}

                  {nextPost ? (
                    <Link
                      to={`/blog/${nextPost.slug || nextPost.id}`}
                      onClick={() => sounds.playClick()}
                      className="p-5 rounded-2xl bg-[#111111] border border-white/[0.12] hover:border-white/35 transition-colors flex items-center justify-end gap-3.5 text-right group"
                    >
                      <div className="min-w-0">
                        <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#858585]">
                          Next Article
                        </div>
                        <div className="text-sm font-bold text-white truncate mt-0.5">
                          {nextPost.title}
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-[#A3A3A3] group-hover:text-white group-hover:translate-x-1 transition-all shrink-0" />
                    </Link>
                  ) : (
                    <div />
                  )}
                </div>
              )}

              {/* Related Articles Section */}
              {relatedPosts.length > 0 && (
                <section className="space-y-5 pt-2" aria-label="Related articles">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#A3A3A3]">
                      Related Reading
                    </div>
                    <Link
                      to="/blog"
                      className="text-xs font-mono text-[#D4D4D4] hover:text-white transition-colors"
                    >
                      All Articles →
                    </Link>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    {relatedPosts.map((rel) => {
                      const relCat =
                        rel.category || rel.tags?.[0] || "Engineering";
                      return (
                        <Link
                          key={rel.id}
                          to={`/blog/${rel.slug || rel.id}`}
                          onClick={() => sounds.playClick()}
                          className="group rounded-2xl bg-[#1E1E1E] border border-white/[0.12] hover:border-white/35 overflow-hidden flex flex-col justify-between transition-colors"
                        >
                          <div className="relative aspect-[16/9] bg-[#111111] overflow-hidden border-b border-white/[0.10]">
                            {rel.cover ? (
                              <img
                                src={rel.cover}
                                alt={rel.title}
                                loading="lazy"
                                className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-[#858585]">
                                <BookOpen className="w-6 h-6" />
                              </div>
                            )}
                          </div>

                          <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                            <div className="space-y-2">
                              <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase text-[#A3A3A3]">
                                <span>{relCat}</span>
                                <span className="text-[#858585]">
                                  {formatPostDate(rel.date)}
                                </span>
                              </div>
                              <h3 className="text-base font-bold text-white group-hover:text-[#D4D4D4] transition-colors line-clamp-2 leading-snug">
                                {rel.title}
                              </h3>
                            </div>

                            <div className="pt-3 border-t border-white/[0.08] inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-white">
                              <span>Read Article</span>
                              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Consultation Callout */}
              <div className="p-7 sm:p-9 rounded-3xl bg-[#111111] border border-white/[0.12] text-center space-y-4">
                <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#A3A3A3]">
                  Discussion &amp; Consultation
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                  Interested in discussing this{" "}
                  <span className="editorial-cursive text-[#D4D4D4]">
                    architecture?
                  </span>
                </h3>
                <p className="text-xs sm:text-sm text-[#B3B3B3] max-w-lg mx-auto">
                  Connect for software architecture advisory, engineering
                  workshops, or digital system collaborations.
                </p>
                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <Link
                    to="/#contact"
                    onClick={() => sounds.playClick()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#090909] hover:bg-[#D4D4D4] font-mono font-bold text-xs uppercase tracking-wider transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Get In Touch</span>
                  </Link>
                  <Link
                    to="/blog"
                    onClick={() => sounds.playClick()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#171717] border border-white/[0.14] text-white hover:border-white/35 font-mono font-semibold text-xs uppercase tracking-wider transition-colors"
                  >
                    <span>All Articles</span>
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </main>

      <Footer />
      <ScrollToTop />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onResume={() => setResumeOpen(true)}
      />

      <Modal open={resumeOpen} onClose={() => setResumeOpen(false)}>
        <ResumeViewer />
      </Modal>
    </div>
  );
}
