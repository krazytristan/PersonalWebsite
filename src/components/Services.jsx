import { motion, useReducedMotion } from "framer-motion";
import {
  Globe,
  Code2,
  Layers,
  Database,
  PenTool,
  GraduationCap,
  Terminal,
  ArrowUpRight,
} from "lucide-react";
import { SpotlightCard, TiltCard } from "./MotionPrimitives";
import SectionWatermark from "./motion/SectionWatermark";

const SERVICES = [
  {
    num: "01",
    title: "Web Application Development",
    desc: "Designing and building responsive, high-availability web platforms with React, TypeScript, Tailwind CSS, and modern backend APIs.",
    icon: Globe,
  },
  {
    num: "02",
    title: "Software Engineering",
    desc: "Delivering maintainable, modular, and fault-tolerant software solutions grounded in clean architecture and defensive validation.",
    icon: Code2,
  },
  {
    num: "03",
    title: "System Design and Development",
    desc: "Architecting multi-tier workflows, role-based access control, reservation locking, and hardware-to-cloud integrations.",
    icon: Layers,
  },
  {
    num: "04",
    title: "Database Management",
    desc: "Modeling normalized relational schemas in MySQL and PostgreSQL alongside real-time Firebase and Firestore data pipelines.",
    icon: Database,
  },
  {
    num: "05",
    title: "UI/UX Design",
    desc: "Crafting accessible, intuitive interfaces with clear visual hierarchy, design tokens, and purposeful motion choreography.",
    icon: PenTool,
  },
  {
    num: "06",
    title: "Academic Technology Solutions",
    desc: "Building campus portals, class scheduling engines, optical attendance systems, and digital publication platforms.",
    icon: GraduationCap,
  },
  {
    num: "07",
    title: "Technical Training and Instruction",
    desc: "Teaching computer science, full-stack web development, and software engineering practices in higher education and workshops.",
    icon: Terminal,
  },
];

export default function Services() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="relative py-24 sm:py-32 bg-transparent text-brand-text overflow-hidden border-t border-brand-border"
    >
      <SectionWatermark
        index="05"
        label="SERVICES"
        sublabel="CAPABILITIES & ADVISORY"
        direction="ltr"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-18">
          <div className="max-w-3xl space-y-4">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0.15, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.06 }}
              className="text-xs font-mono tracking-[0.22em] uppercase text-brand-primary"
            >
              05 / SERVICES &amp; EXPERTISE
            </motion.div>

            <motion.h2
              initial={reduceMotion ? false : { opacity: 0.15, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.06 }}
              transition={{ delay: 0.05 }}
              className="text-[clamp(2.25rem,5vw,4.15rem)] font-black tracking-[-0.035em] leading-[0.98] text-brand-text"
            >
              How I Can{" "}
              <span className="gradient-brand editorial-cursive">Contribute.</span>
            </motion.h2>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0.15, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.06 }}
              transition={{ delay: 0.12 }}
              className="text-base sm:text-lg text-brand-muted leading-relaxed max-w-2xl"
            >
              Practical engineering, systems architecture, UI/UX craft, and IT instruction tailored for organizations, startups, and academic{" "}
              <span className="editorial-cursive text-brand-text">
                institutions.
              </span>
            </motion.p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-brand-primary hover:underline shrink-0"
          >
            <span>Discuss a Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Minimal Service Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.num}
                initial={reduceMotion ? false : { opacity: 0.15, y: 18, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.06 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <TiltCard maxTilt={5} className="h-full">
                  <SpotlightCard className="h-full p-6 rounded-2xl glass-card hover:border-brand-primary/50 transition-colors flex flex-col justify-between space-y-5">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono text-brand-primary font-bold">
                          {service.num}
                        </span>
                        <div className="w-9 h-9 rounded-xl bg-brand-primary/10 border border-brand-primary/20 text-brand-primary flex items-center justify-center">
                          <Icon className="w-4 h-4" />
                        </div>
                      </div>

                      <h3 className="text-lg font-bold text-brand-text leading-snug">
                        {service.title}
                      </h3>

                      <p className="text-sm text-brand-muted leading-relaxed">
                        {service.desc}
                      </p>
                    </div>
                  </SpotlightCard>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
