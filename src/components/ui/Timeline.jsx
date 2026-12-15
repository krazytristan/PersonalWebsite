import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { GraduationCap, Code2, Cpu, Award } from "lucide-react";

const milestones = [
  {
    year: "2024 – Present",
    role: "Lead Systems Architect & Consultant",
    institution: "Civic GovTech & Enterprise Platforms",
    desc: "Architecting end-to-end cloud platforms including the Barangay Cloud ERP system, SHA-256 QR verification engines, and high-concurrency laboratory reservation suites.",
    icon: Award,
    tag: "Architecture",
  },
  {
    year: "2023 – 2024",
    role: "IoT & Hardware Integration Lead",
    institution: "Applied Systems & Telemetry Lab",
    desc: "Spearheaded research connecting ESP32 microcontroller sensor nodes with real-time cloud data pipelines and environmental monitoring dashboards.",
    icon: Cpu,
    tag: "IoT & Embedded",
  },
  {
    year: "2021 – 2023",
    role: "Full-Stack Software Engineer",
    institution: "Academic & Enterprise Solutions",
    desc: "Engineered custom academic attendance platforms, schedule conflict matrices, and normalized relational MySQL database systems for university operations.",
    icon: Code2,
    tag: "Engineering",
  },
  {
    year: "2018 – Present",
    role: "Computer Science & IT Educator",
    institution: "Higher Education / Batangas State University",
    desc: "Lecturing on algorithms, full-stack web engineering, and system analysis. Mentored 500+ students through real-world software capstone platforms.",
    icon: GraduationCap,
    tag: "Higher Education",
  },
];

export default function Timeline() {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });

  const beamScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={containerRef} className="relative pl-7 sm:pl-9 space-y-6">
      {/* Static Track Line */}
      <div className="absolute left-[11px] top-2 bottom-2 w-[2px] bg-brand-primary/15 rounded-full" />

      {/* Scroll-Linked Glowing Laser Progress Beam */}
      {!reduceMotion && (
        <motion.div
          style={{ scaleY: beamScaleY, originY: 0 }}
          className="absolute left-[11px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-[var(--brand-primary)] to-[var(--brand-accent)] rounded-full shadow-glow-primary"
        />
      )}

      {milestones.map((m, i) => {
        const Icon = m.icon;
        return (
          <motion.div
            key={m.year + m.role}
            initial={!reduceMotion ? { opacity: 0, x: -16 } : false}
            whileInView={!reduceMotion ? { opacity: 1, x: 0 } : false}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative group"
          >
            {/* Glowing Timeline Marker with Icon */}
            <div className="absolute -left-[28px] sm:-left-[36px] top-1.5 w-6 h-6 rounded-full bg-brand-card border-2 border-brand-primary flex items-center justify-center text-brand-primary shadow-md shadow-brand-primary/30 group-hover:scale-110 group-hover:bg-brand-primary group-hover:text-brand-onPrimary transition-all z-10">
              <Icon className="w-3 h-3" />
            </div>

            <div className="p-4 sm:p-5 rounded-2xl glass-card border border-brand-border group-hover:border-brand-primary/50 transition-all">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-brand-primary/15 text-brand-primary border border-brand-primary/30">
                  {m.year}
                </span>
                <span className="text-[11px] font-mono text-brand-accent font-semibold">
                  {m.tag}
                </span>
              </div>

              <h4 className="text-base sm:text-lg font-bold text-brand-text group-hover:text-brand-primary transition-colors">
                {m.role}
              </h4>
              <p className="text-xs font-medium text-brand-primary mt-0.5">
                {m.institution}
              </p>

              <p className="mt-2 text-xs sm:text-sm text-brand-muted leading-relaxed">
                {m.desc}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
