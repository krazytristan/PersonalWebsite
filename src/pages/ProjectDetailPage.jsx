import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Server,
  CheckCircle2,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ExternalLink,
  Layers,
  Code2,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import CommandPalette from "../components/CommandPalette";
import Modal from "../components/ui/Modal";
import ResumeViewer from "../components/ResumeViewer";
import { PageTransition, SpotlightCard, MagneticButton } from "../components/MotionPrimitives";
import { getStoredProjects } from "../data/projects";

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const [resumeOpen, setResumeOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [allProjects, setAllProjects] = useState(() => getStoredProjects());

  useEffect(() => {
    const onUpdate = () => setAllProjects(getStoredProjects());
    window.addEventListener("projects-updated", onUpdate);
    return () => window.removeEventListener("projects-updated", onUpdate);
  }, []);

  const currentIndex = allProjects.findIndex((p) => p.slug === slug || p.id === slug);
  const project = currentIndex >= 0 ? allProjects[currentIndex] : allProjects[0];
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : null;

  if (!project) return null;

  const tocItems = [
    { id: "overview", label: "01. System Overview" },
    ...(project.metrics ? [{ id: "metrics", label: "02. Impact Metrics" }] : []),
    ...(project.architecture ? [{ id: "architecture", label: "03. Architecture Specs" }] : []),
    ...(project.highlights ? [{ id: "highlights", label: "04. Engineering Highlights" }] : []),
    ...(project.stack ? [{ id: "stack", label: "05. Technology Stack" }] : []),
  ];

  return (
    <PageTransition className="relative min-h-screen bg-brand-bg text-brand-text overflow-x-hidden flex flex-col">
      <SEO
        title={`${project.title} — Case Study | Tristan Jorge Cuartero`}
        description={project.desc || project.description}
      />

      {/* Ambient Architectural Grid */}
      <div className="fixed inset-0 bg-grid-pattern mask-radial pointer-events-none opacity-60 -z-10" />

      <Navbar
        onResume={() => setResumeOpen(true)}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main className="relative pt-24 sm:pt-32 pb-24 flex-1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Breadcrumb */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/#projects"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-brand-border text-xs font-semibold text-brand-muted hover:text-brand-text hover:border-brand-primary transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to All Systems</span>
            </Link>

            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-brand-primary/10 text-brand-primary border border-brand-primary/20">
              {project.category} • {project.duration || project.year}
            </span>
          </div>

          {/* Browser-Frame Hero Visual */}
          <SpotlightCard className="mb-12 overflow-hidden">
            <div className="px-4 py-3 bg-brand-surface/90 border-b border-brand-border flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <div className="px-4 py-0.5 rounded-full bg-brand-bg/70 border border-brand-border text-[11px] font-mono text-brand-muted">
                case-study://{project.slug || project.id}
              </div>
              <span className="text-[11px] font-mono font-bold text-brand-primary">
                {project.badge}
              </span>
            </div>

            <div className="relative aspect-[21/9] bg-brand-card overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-brand-bg/20 to-transparent" />
            </div>
          </SpotlightCard>

          {/* Split Case Study Layout: Sticky TOC (Left 4) + Deep Dive Content (Right 8) */}
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Sticky Table of Contents */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <SpotlightCard className="p-6 space-y-4">
                <div className="text-xs font-mono font-bold uppercase tracking-widest text-brand-primary flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Case Study Index</span>
                </div>

                <nav className="space-y-1.5" aria-label="Case study sections">
                  {tocItems.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="block px-3 py-2 rounded-xl text-xs font-mono text-brand-muted hover:text-brand-text hover:bg-brand-primary/10 transition"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>

                <div className="pt-4 border-t border-brand-border space-y-2 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-brand-muted">Role:</span>
                    <span className="text-brand-text font-semibold text-right">{project.role}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-muted">Timeline:</span>
                    <span className="text-brand-primary font-semibold">{project.duration || project.year}</span>
                  </div>
                </div>
              </SpotlightCard>
            </aside>

            {/* Main Case Study Content */}
            <div className="lg:col-span-8 space-y-10">
              {/* 01. Overview */}
              <section id="overview" className="space-y-4 scroll-mt-28">
                <h1 className="text-[clamp(1.85rem,3.5vw,3rem)] font-extrabold tracking-[-0.03em] text-brand-text leading-tight">
                  {project.title}
                </h1>
                <p className="text-base sm:text-lg text-brand-muted leading-relaxed max-w-prose">
                  {project.description || project.desc}
                </p>
              </section>

              {/* 02. Impact Metrics */}
              {project.metrics && (
                <section id="metrics" className="scroll-mt-28 space-y-4">
                  <h2 className="text-lg font-bold text-brand-text flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-brand-primary" />
                    <span>Verified Impact & Telemetry</span>
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                    {Object.entries(project.metrics).map(([key, val]) => (
                      <SpotlightCard key={key} className="p-4 text-center rounded-2xl">
                        <div className="text-lg sm:text-xl font-black font-mono text-brand-primary">
                          {val}
                        </div>
                        <div className="text-[11px] font-mono uppercase text-brand-muted mt-1">
                          {key}
                        </div>
                      </SpotlightCard>
                    ))}
                  </div>
                </section>
              )}

              {/* 03. Architecture Breakdown */}
              {project.architecture && (
                <section id="architecture" className="scroll-mt-28 space-y-4">
                  <h2 className="text-lg font-bold text-brand-text flex items-center gap-2">
                    <Server className="w-4 h-4 text-brand-primary" />
                    <span>System Architecture Breakdown</span>
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {Object.entries(project.architecture).map(([layer, spec]) => (
                      <SpotlightCard key={layer} className="p-5 rounded-2xl">
                        <div className="text-xs font-mono uppercase font-bold text-brand-primary mb-1.5">
                          {layer} Layer
                        </div>
                        <div className="text-xs sm:text-sm text-brand-text leading-relaxed">
                          {spec}
                        </div>
                      </SpotlightCard>
                    ))}
                  </div>
                </section>
              )}

              {/* 04. Key Highlights */}
              {project.highlights && (
                <section id="highlights" className="scroll-mt-28 space-y-4">
                  <h2 className="text-lg font-bold text-brand-text flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>Key Engineering Features & Solved Challenges</span>
                  </h2>
                  <div className="space-y-2.5">
                    {project.highlights.map((h, i) => (
                      <div
                        key={i}
                        className="p-4 rounded-2xl glass-panel border border-brand-border flex items-start gap-3"
                      >
                        <Sparkles className="w-4 h-4 text-brand-primary mt-0.5 shrink-0" />
                        <span className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                          {h}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 05. Tech Stack */}
              {project.stack && (
                <section id="stack" className="scroll-mt-28 space-y-4">
                  <h2 className="text-lg font-bold text-brand-text flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-brand-primary" />
                    <span>Technology Stack</span>
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3.5 py-1.5 rounded-xl text-xs font-mono font-medium glass-panel border border-brand-border text-brand-text"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {/* Next / Previous Project Navigation Cards */}
              {(prevProject || nextProject) && (
                <div className="pt-8 border-t border-brand-border grid sm:grid-cols-2 gap-4">
                  {prevProject ? (
                    <Link
                      to={`/projects/${prevProject.slug || prevProject.id}`}
                      className="p-5 rounded-2xl glass-card border border-brand-border hover:border-brand-primary transition flex items-center gap-3 group"
                    >
                      <ChevronLeft className="w-5 h-5 text-brand-primary group-hover:-translate-x-1 transition-transform shrink-0" />
                      <div className="min-w-0">
                        <div className="text-[10px] font-mono uppercase text-brand-muted">
                          Previous System
                        </div>
                        <div className="text-sm font-bold text-brand-text truncate">
                          {prevProject.title}
                        </div>
                      </div>
                    </Link>
                  ) : (
                    <div />
                  )}

                  {nextProject ? (
                    <Link
                      to={`/projects/${nextProject.slug || nextProject.id}`}
                      className="p-5 rounded-2xl glass-card border border-brand-border hover:border-brand-primary transition flex items-center justify-end gap-3 text-right group"
                    >
                      <div className="min-w-0">
                        <div className="text-[10px] font-mono uppercase text-brand-muted">
                          Next System
                        </div>
                        <div className="text-sm font-bold text-brand-text truncate">
                          {nextProject.title}
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-brand-primary group-hover:translate-x-1 transition-transform shrink-0" />
                    </Link>
                  ) : (
                    <div />
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onResume={() => setResumeOpen(true)}
      />

      <Modal open={resumeOpen} onClose={() => setResumeOpen(false)}>
        <ResumeViewer />
      </Modal>
    </PageTransition>
  );
}
