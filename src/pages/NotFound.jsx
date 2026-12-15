import { useState } from "react";
import { Link } from "react-router-dom";
import { Home, BookOpen, Terminal } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import CommandPalette from "../components/CommandPalette";
import Modal from "../components/ui/Modal";
import ResumeViewer from "../components/ResumeViewer";
import { SpotlightCard } from "../components/MotionPrimitives";

export default function NotFound() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-transparent text-brand-text overflow-x-clip selection:bg-brand-primary/20 selection:text-brand-primary flex flex-col">
      <SEO
        title="404 — Route Not Found | Tristan Jorge Cuartero"
        description="The architectural route you requested does not exist."
      />

      {/* Global Synchronized Navbar */}
      <Navbar
        onResume={() => setResumeOpen(true)}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main className="relative z-10 flex-1 grid place-items-center px-4 pt-28 pb-20">
        <SpotlightCard className="relative max-w-lg w-full p-6 sm:p-10 shadow-2xl">
          {/* Terminal Window Header */}
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-brand-border">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <span className="text-[11px] font-mono text-brand-muted">
              tristan-cluster // error-handler
            </span>
          </div>

          <div className="text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-brand-primary/10 border border-brand-primary/25 text-brand-primary flex items-center justify-center">
              <Terminal className="w-7 h-7" />
            </div>

            <div className="text-xs font-mono font-bold uppercase tracking-widest text-brand-primary">
              HTTP 404 // ROUTE_NOT_FOUND
            </div>

            <h1 className="text-4xl sm:text-5xl font-black tracking-[-0.03em] text-brand-text">
              Endpoint <span className="editorial-cursive">Missing</span>
            </h1>

            <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
              The architectural route you requested could not be located in this{" "}
              <span className="editorial-cursive text-brand-text">
                cluster.
              </span>
            </p>

            <div className="p-3.5 rounded-2xl glass-panel border border-brand-border text-left font-mono text-xs text-brand-muted space-y-1">
              <div>
                <span className="text-brand-primary font-bold">tristan@arch:~$</span>{" "}
                <span className="text-brand-text">resolve --route</span>
              </div>
              <div className="text-rose-400">
                ERR: The requested architecture node could not be located in this cluster.
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
              <Link
                to="/"
                className="btn-mono-primary inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-xs shadow-md transition"
              >
                <Home className="w-4 h-4" />
                <span>Return Home</span>
              </Link>

              <Link
                to="/blog"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl glass-card border border-brand-border text-brand-text font-semibold text-xs hover:border-brand-primary transition"
              >
                <BookOpen className="w-4 h-4 text-brand-primary" />
                <span>Read Blog</span>
              </Link>
            </div>
          </div>
        </SpotlightCard>
      </main>

      <Footer />

      {/* Command Palette */}
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onResume={() => setResumeOpen(true)}
      />

      {/* Resume Modal */}
      <Modal open={resumeOpen} onClose={() => setResumeOpen(false)}>
        <ResumeViewer />
      </Modal>
    </div>
  );
}
