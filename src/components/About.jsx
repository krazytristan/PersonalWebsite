import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  GraduationCap,
  Layers,
  Globe,
  Cpu,
  Sparkles,
  BookOpen,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import {
  ImageReveal,
  MagneticButton,
  SpotlightCard,
  TiltCard,
} from "./MotionPrimitives";
import { getStoredProjects } from "../data/projects";
import { sounds } from "../utils/audio";

const PROFESSIONAL_HIGHLIGHTS = [
  {
    num: "01",
    title: "Software Development",
    desc: "Building functional, maintainable full-stack applications with clean architecture and defensive engineering.",
    icon: Code2,
  },
  {
    num: "02",
    title: "IT Education",
    desc: "Teaching computer science and software engineering at AMA Computer College – Lipa Campus.",
    icon: GraduationCap,
  },
  {
    num: "03",
    title: "Academic Technology",
    desc: "Developing campus portals, class scheduling systems, and optical attendance platforms for institutions.",
    icon: BookOpen,
  },
  {
    num: "04",
    title: "System Design",
    desc: "Designing structured, scalable, and interconnected digital workflows with normalized relational databases.",
    icon: Layers,
  },
  {
    num: "05",
    title: "Web Application Development",
    desc: "Crafting responsive React, TypeScript, and Tailwind CSS interfaces backed by reliable APIs.",
    icon: Globe,
  },
  {
    num: "06",
    title: "Digital Innovation",
    desc: "Connecting IoT hardware telemetry, QR verification, and paperless civic platforms to solve real problems.",
    icon: Cpu,
  },
];

const JOURNEY_MILESTONES = [
  {
    date: "September 2024 – Present",
    title: "IT Instructor",
    institution: "AMA Computer College – Lipa Campus",
    desc: "Teaching computer science and IT subjects, guiding students through practical software engineering, and connecting classroom concepts with real-world systems.",
  },
  {
    date: "2024 – Present",
    title: "Systems Architect & Software Developer",
    institution: "NEXGEN Technology IT Solutions / Civic & Academic Systems",
    desc: "Designing and deploying production platforms including Barangay Cloud ERP, QR-verified document workflows, and laboratory reservation systems.",
  },
  {
    date: "2023 – 2024",
    title: "IoT & Hardware Integration Lead",
    institution: "Applied Systems & Telemetry Research",
    desc: "Developed ESP32 microcontroller sensor nodes connected to real-time cloud dashboards for environmental and capacity monitoring.",
  },
  {
    date: "2021 – 2023",
    title: "Full-Stack Software Engineer",
    institution: "Academic & Enterprise Solutions",
    desc: "Built custom attendance engines, class schedule conflict detectors, and normalized MySQL database systems for institutional operations.",
  },
  {
    date: "BS Computer Science",
    title: "Bachelor of Science in Computer Science",
    institution: "Batangas State University – Alangilan",
    desc: "Completed undergraduate Computer Science studies with a focus on software engineering, database architecture, and applied systems.",
  },
];

const WORK_PHILOSOPHY = [
  {
    title: "Continuous Learning",
    note: "Staying curious across evolving frameworks, systems, and pedagogy.",
  },
  {
    title: "Technology with Purpose",
    note: "Building tools that address concrete human and institutional needs.",
  },
  {
    title: "Practical Problem Solving",
    note: "Choosing clarity, reliability, and maintainability over unnecessary complexity.",
  },
  {
    title: "Collaboration",
    note: "Partnering with educators, teams, and communities to ship meaningful work.",
  },
  {
    title: "Knowledge Sharing",
    note: "Mentoring students to bridge theory and real-world software craft.",
  },
  {
    title: "Thoughtful Innovation",
    note: "Refining interfaces and systems until every interaction feels intentional.",
  },
];

export default function About() {
  const reduceMotion = useReducedMotion();
  const timelineRef = useRef(null);
  const [featuredPreview, setFeaturedPreview] = useState(() =>
    getStoredProjects().slice(0, 3)
  );

  useEffect(() => {
    const syncProjects = () => setFeaturedPreview(getStoredProjects().slice(0, 3));
    window.addEventListener("projects-updated", syncProjects);
    return () => window.removeEventListener("projects-updated", syncProjects);
  }, []);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 65%"],
  });
  const timelineLineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 lg:py-36 bg-brand-bg text-brand-text overflow-hidden border-t border-brand-border"
    >
      {/* Subtle Atmospheric Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-[-10%] w-[520px] h-[520px] rounded-full blur-[160px]"
        style={{ background: "rgba(var(--brand-primary-rgb), 0.1)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-40 left-[-12%] w-[460px] h-[460px] rounded-full blur-[160px]"
        style={{ background: "rgba(var(--brand-accent-rgb), 0.08)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-24 sm:space-y-32">
        {/* ================= 1. ABOUT HERO — EDITORIAL INTRODUCTION ================= */}
        <div className="max-w-4xl space-y-6">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="text-xs font-mono tracking-[0.22em] uppercase text-brand-primary"
          >
            01 / ABOUT ME
          </motion.div>

          <h2 className="text-[clamp(2.2rem,5.2vw,4.5rem)] font-black tracking-[-0.035em] leading-[1.02] text-brand-text overflow-hidden">
            <motion.span
              initial={reduceMotion ? false : { y: "100%", opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block"
            >
              Building Technology.{" "}
              <span className="gradient-brand">Empowering People.</span>{" "}
              Creating Meaningful Digital Experiences.
            </motion.span>
          </h2>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-xl text-brand-secondaryText font-light leading-relaxed max-w-3xl"
          >
            I&apos;m <strong className="font-semibold text-brand-text">Tristan Jorge Cuartero</strong> — a Computer Science graduate, IT Educator, and software developer focused on turning complex operational needs into clear, dependable digital systems.
          </motion.p>
        </div>

        {/* ================= 2. INTERACTIVE 3D PORTRAIT & STRUCTURED BIOGRAPHY ================= */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT: Alternative 3D Portrait Composition (5 Cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
            <div className="relative">
              {/* Decorative Corner Blueprint Accents */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 -left-3 w-12 h-12 border-t-2 border-l-2 border-brand-primary/50 rounded-tl-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 -right-3 w-12 h-12 border-b-2 border-r-2 border-brand-accent/50 rounded-br-2xl"
              />

              <TiltCard maxTilt={6}>
                <ImageReveal className="relative aspect-[4/5] rounded-2xl overflow-hidden glass-elevated group">
                  <img
                    src="/images/BSU_6102.jpg"
                    alt="Tristan Jorge Cuartero — Systems Architect and IT Educator"
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090B14]/85 via-[#090B14]/15 to-transparent pointer-events-none" />

                  {/* Floating Top-Right Role Tag */}
                  <div className="hidden sm:flex absolute top-4 right-4 items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#090B14]/65 backdrop-blur-md border border-white/15 text-[10px] font-mono text-[#F5F6FC]">
                    <GraduationCap className="w-3 h-3 text-[#66A6FF]" />
                    <span>BSCS • IT Educator</span>
                  </div>

                  {/* Floating Identity Card inside Portrait Frame */}
                  <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-[#090B14]/70 backdrop-blur-xl border border-white/15 text-[#F5F6FC] flex items-center justify-between gap-3">
                    <div>
                      <div className="text-xs sm:text-sm font-bold tracking-tight">
                        Tristan Jorge Cuartero
                      </div>
                      <div className="text-[10px] font-mono text-[#A5ADC2] mt-0.5">
                        BSCS • IT Instructor • Software Developer
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#7567F8]/25 border border-[#8B7CFF]/40 text-[10px] font-mono text-[#F5F6FC] shrink-0">
                      <Sparkles className="w-3 h-3 text-[#8B7CFF]" />
                      <span>PH</span>
                    </span>
                  </div>
                </ImageReveal>
              </TiltCard>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-brand-muted px-1">
              <span>BSCS — BSU ALANGILAN</span>
              <span>IT INSTRUCTOR — AMACC LIPA</span>
            </div>
          </div>

          {/* RIGHT: Structured Editorial Biography (7 Cols) */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-8"
          >
            {/* Part 1: Who I Am */}
            <div className="p-6 rounded-2xl glass-card space-y-3">
              <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-brand-primary font-semibold">
                01 // Who I Am
              </div>
              <p className="text-sm sm:text-base text-brand-secondaryText leading-relaxed">
                I hold a Bachelor of Science in Computer Science from <span className="text-brand-text font-medium">Batangas State University – Alangilan</span>. My work sits at the intersection of software engineering, systems architecture, and technical education.
              </p>
            </div>

            {/* Part 2: What I Do */}
            <div className="p-6 rounded-2xl glass-card space-y-3">
              <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-brand-accent font-semibold">
                02 // What I Do
              </div>
              <p className="text-sm sm:text-base text-brand-secondaryText leading-relaxed">
                As a software developer, I design and build web applications, academic management platforms, and civic systems. In parallel, I serve as an <span className="text-brand-text font-medium">IT Instructor at AMA Computer College – Lipa Campus</span>, guiding students through programming fundamentals, database modeling, and real-world software development.
              </p>
            </div>

            {/* Part 3: What Drives Me */}
            <div className="p-6 rounded-2xl glass-card space-y-3">
              <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-brand-primary font-semibold">
                03 // What Drives Me
              </div>
              <p className="text-sm sm:text-base text-brand-secondaryText leading-relaxed">
                I believe great technology should do more than run—it should simplify workflows, improve learning experiences, and solve practical problems for the people who rely on it every day.
              </p>
            </div>

            {/* Personal Details Summary */}
            <div className="pt-4 grid sm:grid-cols-2 gap-6 text-sm border-t border-brand-border">
              <div className="space-y-1">
                <div className="text-[11px] font-mono uppercase tracking-widest text-brand-muted">
                  Education
                </div>
                <div className="text-brand-text font-medium">
                  BS Computer Science
                </div>
                <div className="text-xs text-brand-muted">
                  Batangas State University – Alangilan
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-[11px] font-mono uppercase tracking-widest text-brand-muted">
                  Current Academic Role
                </div>
                <div className="text-brand-text font-medium">
                  IT Instructor
                </div>
                <div className="text-xs text-brand-muted">
                  AMA Computer College – Lipa Campus
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-[11px] font-mono uppercase tracking-widest text-brand-muted">
                  Location
                </div>
                <div className="text-xs text-brand-secondaryText">
                  Lipa City, Batangas, Philippines
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-widest text-brand-muted">
                  Profiles
                </div>
                <div className="flex items-center gap-4">
                  <a
                    href="https://github.com/krazytristan"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sounds.playClick()}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-brand-text hover:text-brand-primary transition"
                  >
                    <FaGithub className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/tristan-jorge-cuartero/"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sounds.playClick()}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-brand-text hover:text-brand-accent transition"
                  >
                    <FaLinkedinIn className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ================= 3. PROFESSIONAL HIGHLIGHTS GRID ================= */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-brand-border">
            <div>
              <div className="text-xs font-mono tracking-[0.2em] uppercase text-brand-primary mb-2">
                PROFESSIONAL HIGHLIGHTS
              </div>
              <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-brand-text">
                Core Areas of Focus
              </h3>
            </div>
            <p className="text-xs font-mono text-brand-muted uppercase tracking-wider">
              Architecture • Engineering • Education
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROFESSIONAL_HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.num}
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                >
                  <TiltCard maxTilt={5} className="h-full">
                    <SpotlightCard className="h-full p-6 rounded-2xl glass-card flex flex-col justify-between space-y-4">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono font-bold text-brand-primary">
                            {item.num}
                          </span>
                          <div className="w-9 h-9 rounded-xl bg-brand-primary/12 border border-brand-primary/25 text-brand-primary flex items-center justify-center">
                            <Icon className="w-4 h-4" />
                          </div>
                        </div>
                        <h4 className="text-lg font-bold text-brand-text">
                          {item.title}
                        </h4>
                        <p className="text-sm text-brand-secondaryText leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </SpotlightCard>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ================= 4. PERSONAL JOURNEY / TIMELINE ================= */}
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-3">
            <div className="text-xs font-mono tracking-[0.2em] uppercase text-brand-primary">
              PERSONAL JOURNEY
            </div>
            <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-brand-text">
              Academic &amp; Career Path
            </h3>
            <p className="text-sm text-brand-secondaryText leading-relaxed max-w-sm">
              Key milestones across university studies, higher education instruction, and production systems engineering.
            </p>
          </div>

          <div ref={timelineRef} className="lg:col-span-8 relative pl-7 sm:pl-10 space-y-6">
            {/* Static Vertical Hairline */}
            <div className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px bg-brand-border" />

            {/* Scroll-Linked Animated Indicator */}
            {!reduceMotion && (
              <motion.div
                style={{ scaleY: timelineLineScaleY, originY: 0 }}
                className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-[var(--brand-primary)] via-[var(--brand-accent)] to-transparent"
              />
            )}

            {JOURNEY_MILESTONES.map((item, idx) => (
              <motion.div
                key={item.date + item.title}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="relative group"
              >
                <span className="absolute -left-[25px] sm:-left-[34px] top-6 w-2.5 h-2.5 rounded-full bg-brand-bg border-2 border-brand-primary group-hover:scale-125 group-hover:bg-brand-primary transition-all" />

                <div className="p-5 sm:p-6 rounded-2xl glass-card hover:-translate-y-0.5 transition-all">
                  <div className="text-xs font-mono uppercase tracking-wider text-brand-primary mb-1.5">
                    {item.date}
                  </div>
                  <h4 className="text-lg sm:text-xl font-bold text-brand-text">
                    {item.title}
                  </h4>
                  <div className="text-xs sm:text-sm font-medium text-brand-muted mt-0.5">
                    {item.institution}
                  </div>
                  <p className="mt-3 text-sm text-brand-secondaryText leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ================= 5. WORK PHILOSOPHY ================= */}
        <div className="pt-12 border-t border-brand-border space-y-8">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-mono tracking-[0.2em] uppercase text-brand-primary">
              WORK PHILOSOPHY
            </div>
            <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-brand-text">
              Principles That Guide My Craft.
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {WORK_PHILOSOPHY.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={reduceMotion ? undefined : { y: -3 }}
                className="p-5 rounded-2xl glass-subtle hover:border-brand-primary/45 transition-all space-y-2"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-[11px] font-mono font-bold text-brand-primary">
                    0{idx + 1}
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-brand-text">
                    {item.title}
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-brand-secondaryText leading-relaxed">
                  {item.note}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ================= 6. CONNECT ABOUT TO MY PROJECTS ================= */}
        {featuredPreview.length > 0 && (
          <div className="pt-12 border-t border-brand-border space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="text-xs font-mono tracking-[0.2em] uppercase text-brand-primary mb-2">
                  SELECTED SYSTEMS PREVIEW
                </div>
                <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-brand-text">
                  From Ideas to Working Software.
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <MagneticButton
                  href="#projects"
                  onClick={() => sounds.playClick()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-accent)] text-white font-mono font-bold text-xs uppercase tracking-wider shadow-lg shadow-brand-primary/25 hover:opacity-95 transition"
                >
                  <span>Explore My Projects</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </MagneticButton>
                <MagneticButton
                  href="#contact"
                  onClick={() => sounds.playClick()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-subtle hover:border-brand-primary/60 text-brand-text font-mono font-semibold text-xs uppercase tracking-wider transition"
                >
                  <span>Contact Me</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-brand-primary" />
                </MagneticButton>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              {featuredPreview.map((project, idx) => (
                <motion.div
                  key={project.id || project.slug}
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                >
                  <TiltCard maxTilt={5} className="h-full">
                    <Link
                      to={`/projects/${project.slug || project.id}`}
                      onClick={() => sounds.playClick()}
                      className="group h-full rounded-2xl glass-card overflow-hidden flex flex-col justify-between hover:border-brand-primary/50 transition-all"
                    >
                      <div>
                        <div className="aspect-[16/10] overflow-hidden bg-brand-surface border-b border-brand-border">
                          {project.image ? (
                            <img
                              src={project.image}
                              alt={project.title}
                              loading="lazy"
                              className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-xs font-mono text-brand-muted">
                              {project.category || "System"}
                            </div>
                          )}
                        </div>
                        <div className="p-5 space-y-2.5">
                          <h4 className="text-base sm:text-lg font-bold text-brand-text group-hover:text-brand-primary transition-colors flex items-center justify-between gap-2">
                            <span className="truncate">{project.title}</span>
                            <ArrowUpRight className="w-4 h-4 shrink-0 opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </h4>
                          <p className="text-xs sm:text-sm text-brand-secondaryText line-clamp-2 leading-relaxed">
                            {project.desc}
                          </p>
                        </div>
                      </div>

                      <div className="px-5 pb-5 flex flex-wrap gap-1.5">
                        {(project.stack || []).slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-md glass-subtle text-[10px] font-mono text-brand-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </Link>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
