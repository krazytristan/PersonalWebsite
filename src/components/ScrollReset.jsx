import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const NAVBAR_OFFSET_PX = 84;

export default function ScrollReset() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Admin manages its own inner workspace scroll when switching sidebar tabs
    if (pathname.startsWith("/admin")) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior = prefersReduced ? "auto" : "smooth";

    if (hash) {
      const id = hash.replace("#", "");
      const tryScroll = () => {
        const el = document.getElementById(id);
        if (el) {
          const top =
            id === "home"
              ? 0
              : Math.max(
                  0,
                  el.getBoundingClientRect().top +
                    window.scrollY -
                    NAVBAR_OFFSET_PX
                );
          window.scrollTo({ top, behavior });
          return true;
        }
        return false;
      };

      const t1 = window.setTimeout(() => {
        if (!tryScroll()) {
          window.setTimeout(tryScroll, 260);
        }
      }, 140);
      return () => window.clearTimeout(t1);
    }

    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
}
