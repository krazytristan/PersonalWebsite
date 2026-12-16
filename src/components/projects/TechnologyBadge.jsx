import { motion, useReducedMotion } from "framer-motion";
import {
  Code2,
  Database,
  Cpu,
  Layers,
  Globe,
  Terminal,
  Sparkles,
} from "lucide-react";

const TECH_ICON_MAP = {
  react: Globe,
  javascript: Code2,
  typescript: Code2,
  php: Terminal,
  mysql: Database,
  firebase: Database,
  tailwind: Layers,
  esp32: Cpu,
  "c++": Cpu,
  node: Terminal,
};

function getTechIcon(name = "") {
  const lower = name.toLowerCase();
  for (const key of Object.keys(TECH_ICON_MAP)) {
    if (lower.includes(key)) return TECH_ICON_MAP[key];
  }
  return Sparkles;
}

/**
 * Monochrome Agency Technology Pill with subtle tactile interaction and optional filter callback.
 */
export default function TechnologyBadge({
  name,
  index = 0,
  selected = false,
  onClick,
}) {
  const reduceMotion = useReducedMotion();
  const Icon = getTechIcon(name);

  return (
    <motion.button
      type="button"
      initial={reduceMotion ? false : { opacity: 0.2, y: 8, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.06 }}
      transition={{
        duration: 0.28,
        delay: Math.min(0.12 + index * 0.035, 0.35),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={reduceMotion ? undefined : { y: -1.5 }}
      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/60 ${
        selected
          ? "bg-brand-primary text-brand-onPrimary border-brand-primary font-semibold shadow-sm"
          : "glass-subtle text-brand-secondaryText hover:border-brand-primary/40 hover:text-brand-text"
      }`}
    >
      <Icon
        className={`w-3 h-3 shrink-0 ${
          selected ? "text-brand-onPrimary" : "text-brand-muted"
        }`}
      />
      <span>{name}</span>
    </motion.button>
  );
}
