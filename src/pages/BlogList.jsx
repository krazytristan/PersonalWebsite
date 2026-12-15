import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, BookOpen } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BlogSection from "../components/BlogSection";
import ScrollToTop from "../components/ScrollToTop";
import SEO from "../components/SEO";
import CommandPalette from "../components/CommandPalette";
import Modal from "../components/ui/Modal";
import ResumeViewer from "../components/ResumeViewer";
import { getStoredPosts } from "../data/posts";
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

function getPublishedCount() {
  return getStoredPosts().filter(
    (p) => p.published !== false && p.status !== "draft"
  ).length;
}

export default function BlogList() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [publishedCount, setPublishedCount] = useState(getPublishedCount);

  useEffect(() => {
    const onUpdate = () => setPublishedCount(getPublishedCount());
    window.addEventListener("posts-updated", onUpdate);
    return () => window.removeEventListener("posts-updated", onUpdate);
  }, []);

  return (
    <div
      data-theme="dark"
      style={DARK_MONO_VARS}
      className="dark relative min-h-screen bg-[#090909] text-white overflow-x-clip flex flex-col"
    >
      <SEO
        title="The Journal — Essays, Engineering & Tech Notes | Tristan Jorge Cuartero"
        description="Ideas, experiences, and practical insights on software development, technology, education, and building meaningful digital experiences."
      />

      <Navbar
        onResume={() => setResumeOpen(true)}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main className="relative z-10 pt-24 sm:pt-28 flex-1">
        {/* Top Journal Masthead Return Bar */}
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 mb-6 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/#blog"
            onClick={() => sounds.playClick()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#171717] border border-white/[0.12] text-xs font-mono text-[#B3B3B3] hover:text-white hover:border-white/35 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#111111] border border-white/[0.12] text-xs font-mono text-[#D4D4D4]">
            <BookOpen className="w-3.5 h-3.5 text-[#A3A3A3]" />
            <span>
              THE JOURNAL ARCHIVE •{" "}
              <strong className="text-white tabular-nums">
                {String(publishedCount).padStart(2, "0")}
              </strong>{" "}
              {publishedCount === 1 ? "Article" : "Articles"}
            </span>
          </div>
        </div>

        <BlogSection isArchivePage />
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
