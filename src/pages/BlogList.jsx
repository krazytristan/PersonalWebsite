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
    <div className="relative min-h-screen bg-transparent text-brand-text overflow-x-clip flex flex-col">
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
            className="btn-mono-secondary inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-subtle text-xs font-mono text-brand-secondaryText">
            <BookOpen className="w-3.5 h-3.5 text-brand-muted" />
            <span>
              THE JOURNAL ARCHIVE •{" "}
              <strong className="text-brand-text tabular-nums">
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
