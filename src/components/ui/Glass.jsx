/**
 * Reusable Theme-Aware Glassmorphism Surface Primitives
 * Supports levels: "subtle" (Level 1), "standard" (Level 2), "elevated" (Level 3)
 */
export function GlassCard({
  level = "standard",
  className = "",
  children,
  ...props
}) {
  const levelClass =
    level === "subtle"
      ? "glass-subtle"
      : level === "elevated"
      ? "glass-elevated"
      : "glass-card";

  return (
    <div
      className={`${levelClass} rounded-2xl transition-colors ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function GlassPanel({
  level = "standard",
  className = "",
  children,
  ...props
}) {
  const levelClass =
    level === "subtle"
      ? "glass-subtle"
      : level === "elevated"
      ? "glass-elevated"
      : "glass-panel";

  return (
    <div
      className={`${levelClass} rounded-2xl transition-colors ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
