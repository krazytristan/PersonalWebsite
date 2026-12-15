import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { sounds } from "../../utils/audio";

/**
 * Fullscreen Dark-Monochrome Studio Image Lightbox:
 * - Preserves original screenshot colors cleanly against #090909 backdrop
 * - Supports keyboard (Escape, ArrowLeft, ArrowRight), horizontal touch swipes, prev/next arrows, and direct thumbnail jump
 */
export default function ImageLightbox({
  open,
  images = [],
  activeIndex = 0,
  onChangeIndex,
  onClose,
  title = "",
}) {
  const reduceMotion = useReducedMotion();
  const touchStartXRef = useRef(null);

  const goPrev = () => {
    if (images.length <= 1) return;
    sounds.playClick();
    onChangeIndex?.((activeIndex - 1 + images.length) % images.length);
  };

  const goNext = () => {
    if (images.length <= 1) return;
    sounds.playClick();
    onChangeIndex?.((activeIndex + 1) % images.length);
  };

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        sounds.playClick();
        onClose?.();
      } else if (e.key === "ArrowRight" && images.length > 1) {
        sounds.playClick();
        onChangeIndex?.((activeIndex + 1) % images.length);
      } else if (e.key === "ArrowLeft" && images.length > 1) {
        sounds.playClick();
        onChangeIndex?.((activeIndex - 1 + images.length) % images.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, activeIndex, images.length, onChangeIndex, onClose]);

  if (typeof window === "undefined") return null;

  const currentSrc = images[activeIndex] || images[0];

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches?.[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null || images.length <= 1) return;
    const endX = e.changedTouches?.[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (delta > 44) goPrev();
    else if (delta < -44) goNext();
  };

  return createPortal(
    <AnimatePresence>
      {open && currentSrc && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} image gallery`}
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[10000] bg-[#090909]/95 backdrop-blur-xl flex flex-col items-center justify-between p-4 sm:p-8 select-none"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-6xl flex items-center justify-between gap-4 text-xs font-mono text-[#B3B3B3]"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="px-2.5 py-0.5 rounded-full bg-[#1E1E1E] border border-white/[0.12] text-[#D4D4D4] text-[10px] uppercase tracking-[0.18em] shrink-0">
                Gallery
              </span>
              <span className="text-white font-semibold truncate">{title}</span>
              {images.length > 1 && (
                <span className="text-[#858585] tabular-nums shrink-0">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(images.length).padStart(2, "0")}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="w-9 h-9 rounded-full bg-[#171717] border border-white/[0.14] hover:bg-[#252525] hover:border-white/35 text-white flex items-center justify-center transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Center Image Stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl flex-1 flex items-center justify-center my-4"
          >
            {images.length > 1 && (
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="absolute left-1 sm:left-3 z-10 w-10 h-10 rounded-full bg-[#111111]/90 border border-white/[0.16] text-white hover:bg-[#252525] hover:border-white/40 flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <AnimatePresence mode="wait">
              <motion.img
                key={currentSrc}
                src={currentSrc}
                alt={`${title} interface preview ${activeIndex + 1}`}
                initial={
                  reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }
                }
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="max-h-[72vh] w-auto max-w-full rounded-2xl border border-white/[0.14] object-contain shadow-[0_32px_90px_rgba(0,0,0,0.85)] bg-[#111111]"
              />
            </AnimatePresence>

            {images.length > 1 && (
              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="absolute right-1 sm:right-3 z-10 w-10 h-10 rounded-full bg-[#111111]/90 border border-white/[0.16] text-white hover:bg-[#252525] hover:border-white/40 flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Thumbnail Strip & Controls Hint */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl flex flex-col items-center gap-3"
          >
            {images.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-1">
                {images.map((src, idx) => (
                  <button
                    key={`${src}-${idx}`}
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      onChangeIndex?.(idx);
                    }}
                    aria-label={`View screenshot ${idx + 1}`}
                    className={`w-16 h-10 rounded-lg overflow-hidden border transition-all shrink-0 ${
                      activeIndex === idx
                        ? "border-white ring-2 ring-white/30 opacity-100"
                        : "border-white/[0.12] opacity-50 hover:opacity-90"
                    }`}
                  >
                    <img
                      src={src}
                      alt={`${title} thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            <div className="text-[11px] font-mono text-[#858585] text-center">
              {title} — Screenshot {activeIndex + 1} • Use{" "}
              <span className="text-[#D4D4D4]">← / →</span> or swipe to browse
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
