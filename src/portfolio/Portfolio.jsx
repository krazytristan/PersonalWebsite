import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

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
import InitialPageLoader, {
  SESSION_BOOT_KEY,
} from "../components/motion/InitialPageLoader";

import Modal from "../components/ui/Modal";
import ResumeViewer from "../components/ResumeViewer";
import ProjectModal from "../components/ProjectModal";
import CursorSpotlight from "../components/ui/CursorSpotlight";
import ArchitecturalCanvas3D from "../components/motion/ArchitecturalCanvas3D";
import PageTransition from "../components/ui/PageTransition";
import SEO from "../components/SEO";

export default function Portfolio() {
  const prefersReducedMotion = useReducedMotion();

  const isMobile =
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: coarse)").matches;

  /* ================= STATE ================= */
  const [replayIntroKey, setReplayIntroKey] = useState(0);
  const [forceIntro, setForceIntro] = useState(false);
  const [heroReady, setHeroReady] = useState(() => {
    if (typeof window === "undefined") return true;
    try {
      return Boolean(window.sessionStorage.getItem(SESSION_BOOT_KEY));
    } catch {
      return true;
    }
  });
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-brand-bg text-brand-text overflow-x-hidden selection:bg-brand-primary/20 selection:text-brand-primary">
      {/* ================= SEO ================= */}
      <SEO
        title="Tristan Jorge Cuartero (TJC) — Systems Architect, Full-Stack Engineer & IT Educator"
        description="Portfolio of Tristan Jorge Cuartero: multidisciplinary Systems Architect, Full-Stack Developer, Software Engineer, IT Educator, and Digital Solutions builder in Batangas, Philippines."
      />

      {/* ================= INITIAL BRAND BOOT CURTAIN (SESSION ONCE) ================= */}
      <InitialPageLoader
        key={replayIntroKey}
        forceShow={forceIntro}
        onComplete={() => {
          setForceIntro(false);
          setHeroReady(true);
        }}
      />

      {/* ================= GLOBAL 3D MONOCHROME BACKGROUND & SPOTLIGHT ================= */}
      {!prefersReducedMotion && !isMobile && (
        <>
          <ArchitecturalCanvas3D className="fixed inset-0 z-[1] opacity-60 pointer-events-none" />
          <CursorSpotlight />
        </>
      )}

      {/* ================= NAVBAR ================= */}
      <Navbar
        entranceReady={heroReady}
        onResume={() => setResumeOpen(true)}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      {/* ================= MAIN CONTENT ================= */}
      <main className="relative z-10">
        <motion.div
          key={`hero-stage-${replayIntroKey}`}
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0.18, scale: 1.04, filter: "blur(6px)" }
          }
          animate={
            heroReady || prefersReducedMotion
              ? { opacity: 1, scale: 1, filter: "blur(0px)" }
              : { opacity: 0.18, scale: 1.04, filter: "blur(6px)" }
          }
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        >
          <Hero
            introReady={heroReady}
            onOpenPalette={() => setPaletteOpen(true)}
            onResume={() => setResumeOpen(true)}
          />
        </motion.div>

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
      {/* Sticky CTA (desktop only) */}
      {!isMobile && (
        <div className="fixed bottom-6 right-6 z-50">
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
          setHeroReady(false);
          setForceIntro(true);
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
          <Modal open onClose={() => setActiveProject(null)}>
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
