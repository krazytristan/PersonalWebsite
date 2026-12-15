import { motion, useReducedMotion } from "framer-motion";
import ArchitecturalCanvas3D from "./ArchitecturalCanvas3D";
import CancerConstellation from "./CancerConstellation";
import CursorSpotlight from "../ui/CursorSpotlight";

/**
 * Global Ambient Backdrop rendered once at the app root across every route:
 * - Subtle architectural grid & fine film grain texture
 * - Breathing dual-radial monochrome studio atmospheric glows
 * - Subtle parallax Cancer (♋) celestial constellation across the upper sky
 * - Interactive 3D wireframe lattice & floating particle canvas
 * - Desktop cursor spotlight & precision reticle
 */
export default function AmbientBackdrop() {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] overflow-hidden select-none"
      >
        {/* Architectural Blueprint Grid */}
        <div className="absolute inset-0 bg-grid-pattern mask-radial opacity-25 dark:opacity-35" />

        {/* Atmospheric Monochrome Studio Halos */}
        <motion.div
          animate={
            reduceMotion
              ? undefined
              : { scale: [1, 1.07, 1], opacity: [0.85, 1, 0.85] }
          }
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 left-[-8%] w-[360px] h-[360px] sm:w-[540px] sm:h-[540px] rounded-full blur-[150px]"
          style={{ background: "rgba(var(--brand-primary-rgb), 0.08)" }}
        />

        <motion.div
          animate={
            reduceMotion
              ? undefined
              : { scale: [1.05, 0.98, 1.05], opacity: [0.75, 0.95, 0.75] }
          }
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-18%] right-[-8%] w-[340px] h-[340px] sm:w-[520px] sm:h-[520px] rounded-full blur-[160px]"
          style={{ background: "rgba(var(--brand-accent-rgb), 0.075)" }}
        />

        {/* Ambient Cancer (♋) Celestial Constellation in Upper Sky */}
        <div className="absolute top-16 left-3 sm:top-20 sm:left-8 lg:left-14 w-[180px] sm:w-[270px] lg:w-[340px] opacity-40 dark:opacity-45">
          <CancerConstellation variant="ambient" />
        </div>

        {/* Subtle Film Grain */}
        <div className="noise-overlay opacity-[0.03]" />

        {/* 3D Architectural Lattice & Telemetry Particles */}
        {!reduceMotion && (
          <ArchitecturalCanvas3D className="absolute inset-0 w-full h-full opacity-55" />
        )}
      </div>

      {/* Fine-Pointer Desktop Cursor Spotlight */}
      {!reduceMotion && <CursorSpotlight />}
    </>
  );
}
