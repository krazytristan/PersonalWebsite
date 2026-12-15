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
 * Interactive Technology Badge with icon, staggered entrance, and filter toggle.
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
      initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.3,
        delay: Math.min(0.18 + index * 0.04, 0.45),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={reduceMotion ? undefined : { y: -2, scale: 1.04 }}
      whileTap={reduceMotion ? undefined : { scale: 0.96 }}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono border transition-colors ${
        selected
          ? "bg-brand-primary text-brand-onPrimary border-brand-primary shadow-sm"
          : "bg-brand-subtle border-brand-border text-brand-text hover:border-brand-primary/60"
      }`}
    >
      <Icon
        className={`w-3 h-3 shrink-0 ${
          selected ? "text-white" : "text-brand-primary"
        }`}
      />
      <span>{name}</span>
    </motion.button>
  );
}
