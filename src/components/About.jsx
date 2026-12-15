import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { ImageReveal, TiltCard } from "./MotionPrimitives";
import { sounds } from "../utils/audio";

const expertiseAreas = [
  {
    num: "01",
    title: "SYSTEMS ARCHITECTURE",
    desc: "Designing structured, scalable, and interconnected digital systems.",
  },
  {
    num: "02",
    title: "FULL-STACK DEVELOPMENT",
    desc: "Building functional web applications and software solutions.",
  },
  {
    num: "03",
    title: "SOFTWARE ENGINEERING",
    desc: "Developing practical, maintainable, and efficient technology solutions.",
  },
  {
    num: "04",
    title: "IT EDUCATION",
    desc: "Sharing technical knowledge and helping students develop their skills.",
  },
];

const journeyMilestones = [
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

const coreValues = [
  "Continuous Learning",
  "Innovation and Creativity",
  "Problem Solving",
  "Collaboration",
  "Meaningful Technology",
];

export default function About() {
  const reduceMotion = useReducedMotion();
  const timelineRef = useRef(null);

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
        style={{ background: "rgba(139, 92, 246, 0.08)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-24 sm:space-y-32">
        {/* ================= 1. SECTION INTRODUCTION ================= */}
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

          <h2 className="text-[clamp(2.5rem,6vw,5.25rem)] font-black tracking-[-0.035em] leading-[0.95] text-brand-text overflow-hidden">
            <motion.span
              initial={reduceMotion ? false : { y: "100%", opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block"
            >
              Beyond the{" "}
              <span className="gradient-brand">
                Code.
              </span>
            </motion.span>
          </h2>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg sm:text-xl md:text-2xl text-brand-muted font-light leading-relaxed max-w-3xl"
          >
            Technology is more than writing code. It&apos;s about understanding problems, creating meaningful solutions, and building systems that make a difference.
          </motion.p>
        </div>

        {/* ================= 2. ASYMMETRICAL PERSONAL PROFILE ================= */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT: Editorial Portrait Framing (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            <TiltCard maxTilt={5}>
              <ImageReveal className="relative aspect-[4/5] rounded-2xl overflow-hidden glass-elevated group">
                <img
                  src="/images/BSU_6102.jpg"
                  alt="Tristan Jorge Cuartero — Systems Architect and IT Educator"
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono tracking-widest uppercase text-zinc-200">
                  <span>TJC // PROFILE</span>
                  <span className="text-violet-300">BATANGAS, PH</span>
                </div>
              </ImageReveal>
            </TiltCard>

            <div className="flex items-center justify-between text-[11px] font-mono text-brand-muted px-1">
              <span>BS COMPUTER SCIENCE — BSU ALANGILAN</span>
              <span>IT EDUCATOR — AMACC LIPA</span>
            </div>
          </div>

          {/* RIGHT: Identity, Biography & Personal Details (7 Cols) */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="space-y-2 pb-6 border-b border-brand-border">
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-brand-text">
                Tristan Jorge Cuartero
              </h3>
              <p className="text-xs sm:text-sm font-mono tracking-widest uppercase text-brand-primary">
                Systems Architect • Full-Stack Engineer • Software Developer • IT Educator
              </p>
            </div>

            {/* 3. PROFESSIONAL BIOGRAPHY */}
            <div className="space-y-5 text-base sm:text-lg text-brand-muted leading-relaxed max-w-prose font-normal">
              <p>
                I&apos;m Tristan Jorge Cuartero, a Computer Science graduate and technology professional passionate about designing, developing, and improving digital systems.
              </p>
              <p>
                My interests span full-stack development, system architecture, software engineering, user experience, and educational technology.
              </p>
              <p>
                Beyond software development, I work in the academic environment as an IT educator, where I share technical knowledge, guide students, and help connect classroom learning with practical technology.
              </p>
              <p className="text-brand-text font-medium">
                I believe that great technology should not only function efficiently but also solve real problems and create meaningful experiences.
              </p>
            </div>

            {/* 7. PERSONAL DETAILS */}
            <div className="pt-6 border-t border-brand-border grid sm:grid-cols-2 gap-6 text-sm">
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
                  Specializations
                </div>
                <div className="text-xs text-brand-text/80 leading-relaxed">
                  Systems Architecture, Full-Stack Web Engineering, Academic &amp; Civic Platforms, Educational Technology
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-widest text-brand-muted">
                  Profiles
                </div>
                <div className="flex items-center gap-3">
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

        {/* ================= 4. WHAT I DO (EDITORIAL EXPERTISE SHOWCASE) ================= */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-brand-border">
            <div>
              <div className="text-xs font-mono tracking-[0.2em] uppercase text-brand-primary mb-2">
                02 / WHAT I DO
              </div>
              <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-brand-text">
                Core Disciplines
              </h3>
            </div>
            <p className="text-xs font-mono text-brand-muted uppercase tracking-wider">
              Architecture • Engineering • Education
            </p>
          </div>

          <div className="divide-y divide-brand-border border-b border-brand-border">
            {expertiseAreas.map((area, idx) => (
              <motion.div
                key={area.num}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="group py-6 sm:py-8 grid md:grid-cols-12 gap-4 md:gap-8 items-baseline hover:bg-brand-subtle px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-xl transition-colors"
              >
                <div className="md:col-span-2 text-xs font-mono tracking-widest text-brand-primary">
                  {area.num}
                </div>
                <div className="md:col-span-4 text-lg sm:text-xl font-bold tracking-tight text-brand-text group-hover:translate-x-1.5 transition-transform duration-300">
                  {area.title}
                </div>
                <div className="md:col-span-6 text-sm sm:text-base text-brand-muted leading-relaxed">
                  {area.desc}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ================= 5. PROFESSIONAL JOURNEY (SCROLL-TRIGGERED TIMELINE) ================= */}
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-3">
            <div className="text-xs font-mono tracking-[0.2em] uppercase text-brand-primary">
              03 / JOURNEY
            </div>
            <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-brand-text">
              Professional &amp; Academic Path
            </h3>
            <p className="text-sm text-brand-muted leading-relaxed max-w-sm">
              Key milestones across university studies, higher education instruction, and production systems engineering.
            </p>
          </div>

          <div ref={timelineRef} className="lg:col-span-8 relative pl-7 sm:pl-10 space-y-8">
            {/* Static Vertical Hairline */}
            <div className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px bg-brand-border" />

            {/* Scroll-Linked Animated Indicator */}
            {!reduceMotion && (
              <motion.div
                style={{ scaleY: timelineLineScaleY, originY: 0 }}
                className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-[var(--brand-primary)] via-[var(--brand-accent)] to-transparent"
              />
            )}

            {journeyMilestones.map((item, idx) => (
              <motion.div
                key={item.date + item.title}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="relative pb-8 border-b border-brand-border last:border-b-0 last:pb-0 group"
              >
                <span className="absolute -left-[25px] sm:-left-[34px] top-1.5 w-2.5 h-2.5 rounded-full bg-brand-bg border-2 border-brand-primary group-hover:scale-125 group-hover:bg-brand-primary transition-all" />

                <div className="text-xs font-mono uppercase tracking-wider text-brand-primary mb-1.5">
                  {item.date}
                </div>
                <h4 className="text-lg sm:text-xl font-bold text-brand-text">
                  {item.title}
                </h4>
                <div className="text-xs sm:text-sm font-medium text-brand-muted mt-0.5">
                  {item.institution}
                </div>
                <p className="mt-3 text-sm text-brand-muted leading-relaxed max-w-2xl">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ================= 6. PERSONAL VALUES ("WHAT DRIVES MY WORK.") ================= */}
        <div className="pt-12 border-t border-brand-border space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-mono tracking-[0.2em] uppercase text-brand-primary mb-2">
                04 / PRINCIPLES
              </div>
              <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-brand-text">
                What Drives My Work.
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 sm:gap-4">
            {coreValues.map((value, idx) => (
              <motion.div
                key={value}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={reduceMotion ? undefined : { y: -3 }}
                className="px-5 py-3 rounded-full glass-subtle hover:border-brand-primary/50 text-sm sm:text-base font-medium text-brand-text transition cursor-default flex items-center gap-2.5"
              >
                <span className="text-[11px] font-mono text-brand-primary">
                  0{idx + 1}
                </span>
                <span>{value}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
