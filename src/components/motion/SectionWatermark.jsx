import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

/**
 * Interactive Transparent Architectural Section Watermark:
 * - Renders the section's uppercase display name as a layered translucent backdrop
 * - Glides horizontally & vertically with scroll progress (ltr or rtl)
 * - Reacts smoothly on desktop fine-pointers with 3D spring parallax and a cursor-following radial stroke spotlight
 * - Zero React re-renders during cursor movement; strictly honors prefers-reduced-motion
 */
export default function SectionWatermark({
  label,
  index,
  sublabel,
  direction = "ltr",
}) {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef(null);
  const spotRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlightAlpha = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 95, damping: 24, mass: 0.6 });
  const springY = useSpring(mouseY, { stiffness: 95, damping: 24, mass: 0.6 });
  const spotOpacity = useSpring(spotlightAlpha, { stiffness: 140, damping: 28 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const travel = direction === "rtl" ? ["6%", "-6%"] : ["-6%", "6%"];
  const scrollX = useTransform(scrollYProgress, [0, 1], travel);
  const scrollY = useTransform(scrollYProgress, [0, 1], [-14, 16]);
  const indexX = useTransform(
    scrollYProgress,
    [0, 1],
    direction === "rtl" ? [-18, 18] : [18, -18]
  );

  const tiltY = useTransform(springX, [-20, 20], [-1.6, 1.6]);
  const tiltX = useTransform(springY, [-12, 12], [1.2, -1.2]);

  useEffect(() => {
    if (reduceMotion || typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const host = containerRef.current?.parentElement;
    if (!host) return;

    const handlePointerMove = (e) => {
      const hostRect = host.getBoundingClientRect();
      if (!hostRect.width || !hostRect.height) return;

      const nx = (e.clientX - hostRect.left) / hostRect.width - 0.5;
      const ny = (e.clientY - hostRect.top) / hostRect.height - 0.5;
      mouseX.set(nx * -34);
      mouseY.set(ny * -18);
      spotlightAlpha.set(1);

      const spotEl = spotRef.current;
      if (spotEl) {
        const spotRect = spotEl.getBoundingClientRect();
        spotEl.style.setProperty("--wx", `${Math.round(e.clientX - spotRect.left)}px`);
        spotEl.style.setProperty("--wy", `${Math.round(e.clientY - spotRect.top)}px`);
      }
    };

    const handlePointerLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
      spotlightAlpha.set(0);
    };

    host.addEventListener("pointermove", handlePointerMove, { passive: true });
    host.addEventListener("pointerleave", handlePointerLeave, { passive: true });

    return () => {
      host.removeEventListener("pointermove", handlePointerMove);
      host.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [reduceMotion, mouseX, mouseY, spotlightAlpha]);

  const enterOffsetX = direction === "rtl" ? 56 : -56;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-x-0 top-2 sm:top-5 lg:top-6 h-[170px] sm:h-[250px] lg:h-[300px] z-[1] overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto h-full px-5 sm:px-8 lg:px-10 flex flex-col justify-start pt-2 sm:pt-3">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: enterOffsetX }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.02 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col items-center md:items-end justify-center perspective-[1200px]"
        >
          {/* Scroll + Pointer Interactive Transform Layer */}
          <motion.div
            style={
              reduceMotion
                ? undefined
                : {
                    x: scrollX,
                    y: scrollY,
                  }
            }
            className="relative w-full flex justify-center md:justify-end"
          >
            <motion.div
              style={
                reduceMotion
                  ? undefined
                  : {
                      x: springX,
                      y: springY,
                      rotateX: tiltX,
                      rotateY: tiltY,
                    }
              }
              className="relative inline-block will-change-transform"
            >
              {/* Base Layer: Translucent Studio Fill + Whisper-Soft Contour */}
              <span
                className="block font-black uppercase whitespace-nowrap leading-[0.84] tracking-[-0.045em] text-[clamp(3.3rem,12vw,10.75rem)]"
                style={{
                  color: "rgba(var(--brand-primary-rgb), 0.036)",
                  WebkitTextStroke: "1px rgba(var(--brand-primary-rgb), 0.095)",
                }}
              >
                {label}
              </span>

              {/* Interactive Spotlight Layer: Cursor-Illuminated Vector Contour */}
              {!reduceMotion && (
                <motion.span
                  ref={spotRef}
                  style={{
                    opacity: spotOpacity,
                    color: "rgba(var(--brand-primary-rgb), 0.02)",
                    WebkitTextStroke: "1.35px rgba(var(--brand-primary-rgb), 0.30)",
                    maskImage:
                      "radial-gradient(280px circle at var(--wx, -999px) var(--wy, -999px), black 0%, rgba(0,0,0,0.45) 45%, transparent 72%)",
                    WebkitMaskImage:
                      "radial-gradient(280px circle at var(--wx, -999px) var(--wy, -999px), black 0%, rgba(0,0,0,0.45) 45%, transparent 72%)",
                  }}
                  className="pointer-events-none absolute inset-0 block font-black uppercase whitespace-nowrap leading-[0.84] tracking-[-0.045em] text-[clamp(3.3rem,12vw,10.75rem)]"
                >
                  {label}
                </motion.span>
              )}
            </motion.div>
          </motion.div>

          {/* Architectural Counter-Gliding Hairline & Section Index */}
          {(index || sublabel) && (
            <motion.div
              style={reduceMotion ? undefined : { x: indexX }}
              className="mt-2 sm:mt-3 inline-flex items-center gap-2.5 text-[10px] font-mono tracking-[0.28em] uppercase text-brand-text/[0.16] dark:text-white/[0.18]"
            >
              {index && <span>{index}</span>}
              <span className="h-px w-8 sm:w-12 bg-current opacity-60" />
              <span>{sublabel || label}</span>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
