import ArchitecturalCanvas3D from "./ArchitecturalCanvas3D";
import CursorSpotlight from "../ui/CursorSpotlight";

/**
 * Global Architectural Studio Backdrop rendered once across all routes:
 * - GPU-composited drifting studio halos & center aurora wash (zero CSS blur filters)
 * - Dual-scale architectural drafting matrix with animated vertical & horizontal light sweeps
 * - Subtle counter-rotating peripheral observatory compass rings
 * - Unified delta-time 3D geodesic lattice, satellites, waves, meteors & Cancer constellation canvas
 * - Lightweight tiled film grain & idle-sleeping cross-browser cursor spotlight
 */
export default function AmbientBackdrop({ forceDark = false }) {
  const forcedVars = forceDark
    ? {
        "--brand-primary": "#FFFFFF",
        "--brand-primary-rgb": "255, 255, 255",
        "--brand-accent": "#A3A3A3",
        "--brand-accent-rgb": "163, 163, 163",
        "--brand-bg": "#090909",
        "--brand-bg-rgb": "9, 9, 9",
      }
    : undefined;

  return (
    <>
      <div
        aria-hidden="true"
        data-theme={forceDark ? "dark" : undefined}
        style={forcedVars}
        className={`ambient-backdrop-stage z-[1] overflow-hidden select-none pointer-events-none ${
          forceDark ? "dark" : ""
        }`}
      >
        {/* Top-Center Studio Key Light Wash */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 78% 52% at 50% -6%, rgba(var(--brand-primary-rgb), 0.09) 0%, rgba(var(--brand-accent-rgb), 0.032) 42%, transparent 74%)",
          }}
        />

        {/* Upper-Left Counterweight Ambient Halo (GPU compositor drift) */}
        <div
          className="ambient-gpu-layer ambient-halo-primary absolute -top-40 -left-[12%] w-[420px] h-[420px] sm:w-[660px] sm:h-[660px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(var(--brand-primary-rgb), 0.085) 0%, rgba(var(--brand-primary-rgb), 0.028) 38%, transparent 70%)",
          }}
        />

        {/* Lower-Right Horizon Fill Halo (GPU compositor drift) */}
        <div
          className="ambient-gpu-layer ambient-halo-secondary absolute -bottom-44 -right-[10%] w-[420px] h-[420px] sm:w-[640px] sm:h-[640px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(var(--brand-accent-rgb), 0.08) 0%, rgba(var(--brand-accent-rgb), 0.025) 42%, transparent 70%)",
          }}
        />

        {/* Floating Mid-Sky Aurora Wash (figure-8 GPU drift) */}
        <div
          className="ambient-gpu-layer ambient-halo-center absolute top-[22%] inset-x-0 mx-auto w-[520px] h-[360px] sm:w-[780px] sm:h-[500px] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse, rgba(var(--brand-primary-rgb), 0.055) 0%, rgba(var(--brand-accent-rgb), 0.02) 45%, transparent 74%)",
          }}
        />

        {/* Dual-Scale Architectural Blueprint Drafting Matrix */}
        <div className="absolute inset-0 bg-grid-architectural mask-architectural opacity-85 dark:opacity-95" />

        {/* Subtle Architectural Blueprint Calibration Sweeps (pure transform/opacity) */}
        <div
          className="ambient-gpu-layer ambient-sweep-y absolute top-0 left-0 right-0 h-px opacity-0"
          style={{
            background:
              "linear-gradient(90deg, transparent 5%, rgba(var(--brand-primary-rgb), 0.16) 35%, rgba(var(--brand-primary-rgb), 0.24) 50%, rgba(var(--brand-primary-rgb), 0.16) 65%, transparent 95%)",
          }}
        />
        <div
          className="ambient-gpu-layer ambient-sweep-x absolute top-0 bottom-0 left-0 w-px opacity-0"
          style={{
            background:
              "linear-gradient(180deg, transparent 8%, rgba(var(--brand-accent-rgb), 0.14) 38%, rgba(var(--brand-primary-rgb), 0.2) 50%, rgba(var(--brand-accent-rgb), 0.14) 62%, transparent 92%)",
          }}
        />

        {/* Counter-Rotating Peripheral Observatory Compass Rings */}
        <div className="hidden md:flex absolute inset-0 items-center justify-center opacity-[0.075] dark:opacity-[0.085]">
          <svg
            viewBox="0 0 800 800"
            className="ambient-gpu-layer ambient-orbit-cw w-[760px] h-[760px] lg:w-[960px] lg:h-[960px] text-brand-primary"
          >
            <circle
              cx="400"
              cy="400"
              r="376"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.75"
              strokeDasharray="4 14"
            />
            <circle cx="400" cy="24" r="2.2" fill="currentColor" />
            <circle cx="400" cy="776" r="1.8" fill="currentColor" />
          </svg>
          <svg
            viewBox="0 0 600 600"
            className="ambient-gpu-layer ambient-orbit-ccw absolute w-[540px] h-[540px] lg:w-[680px] lg:h-[680px] text-brand-accent"
          >
            <circle
              cx="300"
              cy="300"
              r="282"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.65"
              strokeDasharray="2 10"
            />
            <circle cx="582" cy="300" r="1.8" fill="currentColor" />
          </svg>
        </div>

        {/* Unified 60/120fps 3D Lattice, Satellites, Waves, Meteors & Celestial Field Canvas */}
        <ArchitecturalCanvas3D
          forceDark={forceDark}
          className="absolute inset-0 w-full h-full opacity-95"
        />

        {/* Soft Edge Vignette for Seamless Framing across All Viewports */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 92% 88% at 50% 45%, transparent 56%, rgba(var(--brand-bg-rgb), 0.52) 100%)",
          }}
        />

        {/* Lightweight Tiled Film Grain */}
        <div className="noise-overlay" />
      </div>

      {/* Fine-Pointer Desktop Cursor Spotlight & Precision Reticle */}
      <CursorSpotlight forceDark={forceDark} />
    </>
  );
}
