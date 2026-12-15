import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Sun, Moon, Monitor } from "lucide-react";
import { sounds } from "../../utils/audio";

const MODES = [
  { id: "light", label: "Light", icon: Sun, colorClass: "text-amber-500" },
  { id: "dark", label: "Dark", icon: Moon, colorClass: "text-brand-primary" },
  { id: "system", label: "System", icon: Monitor, colorClass: "text-emerald-500" },
];

/**
 * Centralized 3-Way Theme Toggle (Light / Dark / System) synchronized with window.__theme.
 * - variant="cycle": compact icon button cycling light -> dark -> system
 * - variant="segmented": 3-button pill selector for Appearance Settings
 */
export default function ThemeToggle({
  variant = "cycle",
  className = "",
}) {
  const reduceMotion = useReducedMotion();
  const [mode, setMode] = useState("dark");

  useEffect(() => {
    if (typeof window !== "undefined" && window.__theme) {
      setMode(window.__theme.getMode());
    }
    const onThemeChange = (e) => {
      setMode(e.detail?.mode || window.__theme?.getMode() || "dark");
    };
    window.addEventListener("themechange", onThemeChange);
    return () => window.removeEventListener("themechange", onThemeChange);
  }, []);

  const selectMode = (nextMode) => {
    if (typeof window !== "undefined" && window.__theme) {
      window.__theme.set(nextMode);
      setMode(nextMode);
      sounds.playPop();
    }
  };

  const cycleMode = () => {
    const order = ["light", "dark", "system"];
    const next = order[(order.indexOf(mode) + 1) % order.length];
    selectMode(next);
  };

  if (variant === "segmented") {
    return (
      <div
        role="group"
        aria-label="Theme mode selector"
        className={`inline-flex items-center p-1 rounded-xl glass-subtle border border-brand-border gap-1 ${className}`}
      >
        {MODES.map((m) => {
          const Icon = m.icon;
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => selectMode(m.id)}
              aria-pressed={active}
              className={`relative px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-colors ${
                active
                  ? "text-brand-text font-semibold"
                  : "text-brand-muted hover:text-brand-text"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="themeSegmentedPill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-lg bg-brand-card border border-brand-border shadow-sm -z-0"
                />
              )}
              <Icon className={`relative z-10 w-3.5 h-3.5 ${m.colorClass}`} />
              <span className="relative z-10">{m.label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  const current = MODES.find((m) => m.id === mode) || MODES[1];
  const CurrentIcon = current.icon;

  return (
    <button
      type="button"
      onClick={cycleMode}
      aria-label={`Theme mode: ${current.label}. Click to switch.`}
      title={`Theme: ${current.label} (Click to cycle Light / Dark / System)`}
      className={`w-8 h-8 rounded-lg border border-brand-border bg-brand-card hover:border-brand-primary/50 flex items-center justify-center transition overflow-hidden ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={mode}
          initial={reduceMotion ? false : { rotate: -35, opacity: 0, scale: 0.75 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={reduceMotion ? undefined : { rotate: 35, opacity: 0, scale: 0.75 }}
          transition={{ duration: 0.16 }}
          className="flex items-center justify-center"
        >
          <CurrentIcon className={`w-3.5 h-3.5 ${current.colorClass}`} />
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
