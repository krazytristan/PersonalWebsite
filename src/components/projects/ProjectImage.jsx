import { useRef, useState, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";

/**
 * Interactive 3D Agency Screenshot Container:
 * - Preserves original product screenshot colors inside a dark monochrome studio hardware frame
 * - Smooth perspective tilt on desktop fine-pointers + cursor-following silver specular highlight (zero React state churn)
 * - Graceful image reveal clip transition and automatic fallbackImage handling
 */
export default function ProjectImage({
  src,
  fallbackSrc,
  alt,
  slug,
  numberLabel,
  badge,
  aspectClass = "aspect-[16/10]",
  delay = 0,
  priority = false,
}) {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef(null);
  const sheenRef = useRef(null);
  const [isCoarse, setIsCoarse] = useState(false);
  const [activeSrc, setActiveSrc] = useState(src || fallbackSrc || "");
  const [imgFailed, setImgFailed] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 145, damping: 24, mass: 0.7 });
  const sy = useSpring(my, { stiffness: 145, damping: 24, mass: 0.7 });

  const rotateX = useTransform(sy, [-0.5, 0.5], [5.5, -5.5]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-6.5, 6.5]);
  const badgeX = useTransform(sx, [-0.5, 0.5], [-8, 8]);
  const badgeY = useTransform(sy, [-0.5, 0.5], [-6, 6]);

  useEffect(() => {
    setActiveSrc(src || fallbackSrc || "");
    setImgFailed(false);
  }, [src, fallbackSrc]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setIsCoarse(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  const enable3D = !reduceMotion && !isCoarse;

  const handleMouseMove = (e) => {
    if (!enable3D || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mx.set(px - 0.5);
    my.set(py - 0.5);

    if (sheenRef.current) {
      sheenRef.current.style.setProperty("--sx", `${Math.round(e.clientX - rect.left)}px`);
      sheenRef.current.style.setProperty("--sy", `${Math.round(e.clientY - rect.top)}px`);
      sheenRef.current.style.opacity = "1";
    }
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
    if (sheenRef.current) {
      sheenRef.current.style.opacity = "0";
    }
  };

  const handleImgError = () => {
    if (fallbackSrc && activeSrc !== fallbackSrc) {
      setActiveSrc(fallbackSrc);
    } else {
      setImgFailed(true);
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="perspective-[1200px] w-full"
    >
      <motion.div
        initial={
          reduceMotion
            ? false
            : {
                opacity: 0.25,
                scale: 0.96,
                clipPath: "inset(8% 0% 0% 0%)",
              }
        }
        whileInView={{
          opacity: 1,
          scale: 1,
          clipPath: "inset(0% 0% 0% 0%)",
        }}
        viewport={{ once: false, amount: 0.06 }}
        transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
        style={
          enable3D
            ? {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
            : undefined
        }
        className="relative rounded-2xl overflow-hidden bg-[#111111] border border-white/[0.12] shadow-[0_28px_72px_-24px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.08)] group/img transition-[border-color,box-shadow] duration-300 hover:border-white/30 hover:shadow-[0_34px_84px_-22px_rgba(0,0,0,0.95),0_0_40px_-14px_rgba(212,212,212,0.16)] will-change-transform"
      >
        {/* Minimal Dark Monochrome Studio Header Bar */}
        <div className="px-4 py-2.5 bg-[#171717] border-b border-white/[0.10] flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2 h-2 rounded-full bg-white/30" />
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-white/10" />
          </div>
          <span className="text-[10px] font-mono tracking-[0.16em] uppercase text-[#858585] truncate">
            {slug || "case-study"}
          </span>
          <span className="text-[10px] font-mono font-bold tracking-[0.16em] text-[#D4D4D4] tabular-nums">
            {numberLabel}
          </span>
        </div>

        {/* Screenshot Stage — preserves original colors cleanly */}
        <div className={`relative ${aspectClass} overflow-hidden bg-[#090909]`}>
          {!imgFailed && activeSrc ? (
            <img
              src={activeSrc}
              alt={alt}
              loading={priority ? "eager" : "lazy"}
              onError={handleImgError}
              className="w-full h-full object-cover object-center group-hover/img:scale-[1.035] transition-transform duration-700 ease-out"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1E1E1E] via-[#111111] to-[#090909] p-6 text-center">
              <div className="w-12 h-12 rounded-2xl bg-[#252525] border border-white/[0.12] flex items-center justify-center text-[#D4D4D4]">
                <Layers className="w-6 h-6" />
              </div>
              <div className="text-xs font-mono text-[#B3B3B3] max-w-xs">
                {alt}
              </div>
            </div>
          )}

          {/* Subtle Silver Specular Lighting Track */}
          {enable3D && (
            <div
              ref={sheenRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
              style={{
                background:
                  "radial-gradient(360px circle at var(--sx, 50%) var(--sy, 50%), rgba(212, 212, 212, 0.16), rgba(163, 163, 163, 0.04) 44%, transparent 72%)",
              }}
            />
          )}

          {/* Soft Grounding Vignette */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/70 via-transparent to-transparent" />

          {/* Floating Parallax Metadata Tag */}
          <motion.div
            style={enable3D ? { x: badgeX, y: badgeY } : undefined}
            className="pointer-events-none absolute top-3.5 left-3.5 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#090909]/80 backdrop-blur-md border border-white/[0.15] text-[10px] font-mono tracking-[0.18em] uppercase text-[#D4D4D4]"
          >
            <span className="text-white font-bold">{numberLabel}</span>
            {badge && (
              <>
                <span className="text-[#858585]">/</span>
                <span className="text-[#A3A3A3]">{badge}</span>
              </>
            )}
          </motion.div>

          {/* Subtle Hover Dossier Cue */}
          <div className="pointer-events-none absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#090909]/85 backdrop-blur-md border border-white/[0.16] text-[10px] font-mono uppercase tracking-[0.16em] text-white opacity-0 translate-y-1.5 group-hover/img:opacity-100 group-hover/img:translate-y-0 transition-all duration-300">
            <span>Inspect</span>
            <ArrowUpRight className="w-3 h-3" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
