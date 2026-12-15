import { useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { sounds } from "../../utils/audio";

/**
 * Interactive Fullscreen Image Lightbox with Next/Prev & Keyboard Navigation (ArrowLeft, ArrowRight, Escape).
 */
export default function ImageLightbox({
  open,
  images = [],
  activeIndex = 0,
  onChangeIndex,
  onClose,
  title = "",
}) {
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

  return createPortal(
    <AnimatePresence>
      {open && currentSrc && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} image gallery`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[10000] bg-black/92 backdrop-blur-xl flex flex-col items-center justify-center p-4 sm:p-8"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-6xl flex items-center justify-between gap-4 pb-4 text-xs font-mono text-zinc-300"
          >
            <div className="truncate">
              <span className="text-brand-primary font-semibold mr-2">GALLERY</span>
              <span>{title}</span>
              {images.length > 1 && (
                <span className="text-zinc-500 ml-2">
                  ({activeIndex + 1} / {images.length})
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Main Image Stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl flex items-center justify-center"
          >
            {images.length > 1 && (
              <button
                type="button"
                onClick={() => {
                  sounds.playClick();
                  onChangeIndex?.((activeIndex - 1 + images.length) % images.length);
                }}
                aria-label="Previous image"
                className="absolute left-2 sm:left-4 z-10 w-10 h-10 rounded-full bg-black/70 border border-white/15 text-white hover:border-brand-primary flex items-center justify-center transition"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <AnimatePresence mode="wait">
              <motion.img
                key={currentSrc}
                src={currentSrc}
                alt={`${title} preview ${activeIndex + 1}`}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.22 }}
                className="max-h-[75vh] w-auto max-w-full rounded-2xl border border-white/15 object-contain shadow-2xl"
              />
            </AnimatePresence>

            {images.length > 1 && (
              <button
                type="button"
                onClick={() => {
                  sounds.playClick();
                  onChangeIndex?.((activeIndex + 1) % images.length);
                }}
                aria-label="Next image"
                className="absolute right-2 sm:right-4 z-10 w-10 h-10 rounded-full bg-black/70 border border-white/15 text-white hover:border-brand-primary flex items-center justify-center transition"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Caption */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="pt-4 text-xs font-mono text-zinc-400 text-center"
          >
            {title} — Interface Preview {activeIndex + 1}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
