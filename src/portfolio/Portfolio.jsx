import { useCallback, useState } from "react";
import { AnimatePresence, useReducedMotion } from "framer-motion";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import SystemSimulator from "../components/SystemSimulator";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import Services from "../components/Services";
import Achievements from "../components/Achievements";
import BlogSection from "../components/BlogSection";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

import StickyCTA from "../components/StickyCTA";
import ScrollToTop from "../components/ScrollToTop";
import CommandPalette from "../components/CommandPalette";
import InitialPageLoader from "../components/motion/InitialPageLoader";

import Modal from "../components/ui/Modal";
import ResumeViewer from "../components/ResumeViewer";
import ProjectModal from "../components/ProjectModal";
import PageTransition from "../components/ui/PageTransition";
import SEO from "../components/SEO";

// Module-level flag resets on browser visit/reload while avoiding re-playing curtain on in-app Back navigation
let hasPlayedEntranceThisLoad = false;

export default function Portfolio() {
  const prefersReducedMotion = useReducedMotion();

  const isMobile =
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: coarse)").matches;

  /* ================= STATE ================= */
  const [replayIntroKey, setReplayIntroKey] = useState(0);
  const [showWelcomeEntrance, setShowWelcomeEntrance] = useState(
    () => !prefersReducedMotion && !hasPlayedEntranceThisLoad
  );
  const [heroReady, setHeroReady] = useState(
    () => Boolean(prefersReducedMotion) || hasPlayedEntranceThisLoad
  );
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const handleEntranceComplete = useCallback(() => {
    hasPlayedEntranceThisLoad = true;
    setHeroReady(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-transparent text-brand-text overflow-x-clip selection:bg-brand-primary/20 selection:text-brand-primary">
      {/* ================= SEO ================= */}
      <SEO
        title="Tristan Jorge Cuartero (TJC) — Systems Architect, Full-Stack Engineer & IT Educator"
        description="Portfolio of Tristan Jorge Cuartero: multidisciplinary Systems Architect, Full-Stack Developer, Software Engineer, IT Educator, and Digital Solutions builder in Batangas, Philippines."
      />

      {/* ================= EDITORIAL WELCOME ENTRANCE (VISIT, RELOAD & REPLAY) ================= */}
      {showWelcomeEntrance && (
        <InitialPageLoader
          key={replayIntroKey}
          onComplete={handleEntranceComplete}
        />
      )}

      {/* ================= NAVBAR ================= */}
      <Navbar
        entranceReady={heroReady}
        onResume={() => setResumeOpen(true)}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      {/* ================= MAIN CONTENT ================= */}
      <main className="relative z-10">
        <div key={`hero-stage-${replayIntroKey}`}>
          <Hero
            introReady={heroReady}
            onOpenPalette={() => setPaletteOpen(true)}
            onResume={() => setResumeOpen(true)}
          />
        </div>

        <PageTransition delay={0.05}>
          <About onResume={() => setResumeOpen(true)} />
        </PageTransition>

        <PageTransition delay={0.1}>
          <SystemSimulator />
        </PageTransition>

        <PageTransition delay={0.15}>
          <Projects onOpen={setActiveProject} />
        </PageTransition>

        <PageTransition delay={0.2}>
          <Skills />
        </PageTransition>

        <PageTransition delay={0.22}>
          <Services />
        </PageTransition>

        <PageTransition delay={0.25}>
          <Achievements />
        </PageTransition>

        <PageTransition delay={0.3}>
          <BlogSection />
        </PageTransition>

        <PageTransition delay={0.35}>
          <Contact />
        </PageTransition>
      </main>

      <Footer />

      {/* ================= FLOATING UTILITIES ================= */}
      {/* Sticky CTA (desktop only & scrolled past Hero) */}
      {!isMobile && (
        <div className="hidden md:block fixed bottom-6 right-6 z-50">
          <StickyCTA onResume={() => setResumeOpen(true)} />
        </div>
      )}

      {/* Scroll to Top */}
      <ScrollToTop />

      {/* ================= COMMAND PALETTE (CTRL+K) ================= */}
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onResume={() => setResumeOpen(true)}
        onOpenProject={(project) => setActiveProject(project)}
        onReplayIntro={() => {
          window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? "auto" : "smooth",
          });
          setShowWelcomeEntrance(true);
          setHeroReady(Boolean(prefersReducedMotion));
          setReplayIntroKey((k) => k + 1);
        }}
      />

      {/* ================= RESUME MODAL ================= */}
      <AnimatePresence>
        {resumeOpen && (
          <Modal open onClose={() => setResumeOpen(false)}>
            <ResumeViewer />
          </Modal>
        )}
      </AnimatePresence>

      {/* ================= ARCHITECTURAL PROJECT DOSSIER MODAL ================= */}
      <AnimatePresence>
        {activeProject && (
          <Modal
            open
            darkTheme
            className="!bg-[#090909] !text-white !border-white/[0.12]"
            onClose={() => setActiveProject(null)}
          >
            <ProjectModal
              project={activeProject}
              onClose={() => setActiveProject(null)}
              onSelectProject={(proj) => setActiveProject(proj)}
            />
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
}
