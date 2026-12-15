import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";

/**
 * =====================================================
 * UI BOOTSTRAP (executes BEFORE React renders)
 * =====================================================
 * - Zero-flash theme hydration (light / dark / system)
 * - Reduced motion sync (OS + storage)
 * - Mobile-safe scroll behavior
 * - Cross-tab + OS change sync
 * - <meta name="theme-color"> synchronization
 * - Minimal, safe global theme API
 * =====================================================
 */
(function bootstrapUI() {
  if (typeof window === "undefined") return;

  const THEME_KEY = "theme-mode";        // "light" | "dark" | "system"
  const REDUCED_KEY = "reduced-motion";  // "reduce"
  const root = document.documentElement;

  const mqDark =
    window.matchMedia?.("(prefers-color-scheme: dark)") || null;
  const mqReduced =
    window.matchMedia?.("(prefers-reduced-motion: reduce)") || null;
  const mqCoarse =
    window.matchMedia?.("(pointer: coarse)") || null;

  /* -------------------- Safe Storage -------------------- */
  const safeGet = (key) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  };

  const safeSet = (key, val) => {
    try {
      localStorage.setItem(key, val);
    } catch {}
  };

  const safeRemove = (key) => {
    try {
      localStorage.removeItem(key);
    } catch {}
  };

  /* -------------------- Theme Helpers -------------------- */
  const ensureThemeMeta = () => {
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      document.head.appendChild(meta);
    }
    return meta;
  };

  const getStoredMode = () => {
    const m = safeGet(THEME_KEY);
    return m === "light" || m === "dark" || m === "system"
      ? m
      : "dark";
  };

  const resolveTheme = (mode) => {
    if (mode === "light" || mode === "dark") return mode;
    return mqDark?.matches ? "dark" : "light";
  };

  /* -------------------- Apply Theme -------------------- */
  const applyTheme = (mode) => {
    const resolved = resolveTheme(mode);

    root.classList.toggle("dark", resolved === "dark");
    root.dataset.theme = resolved;
    root.dataset.themeMode = mode;
    root.style.colorScheme = resolved;

    if (document.body) {
      document.body.classList.toggle("dark", resolved === "dark");
      document.body.dataset.theme = resolved;
      document.body.style.colorScheme = resolved;
    }

    try {
      ensureThemeMeta().setAttribute(
        "content",
        resolved === "dark" ? "#090909" : "#F5F5F5"
      );
    } catch {}

    try {
      window.dispatchEvent(
        new CustomEvent("themechange", { detail: { mode, resolved } })
      );
    } catch {}
  };

  /* -------------------- Reduced Motion + Scroll -------------------- */
  const applyReducedMotion = () => {
    const reduced =
      mqReduced?.matches || safeGet(REDUCED_KEY) === "reduce";

    root.classList.toggle("reduced-motion", reduced);
    root.dataset.reducedMotion = reduced
      ? "reduce"
      : "no-preference";

    // IMPORTANT:
    // - Disable smooth scroll for reduced motion
    // - Disable smooth scroll on mobile (pointer: coarse)
    const disableSmooth =
      reduced || mqCoarse?.matches;

    root.style.scrollBehavior = disableSmooth ? "auto" : "smooth";
  };

  /* -------------------- Initial Run (NO FLASH) -------------------- */
  const PERSONA_KEY = "portfolio-persona"; // "engineering" | "indigo" | "academic"
  const getStoredPersona = () => {
    const p = safeGet(PERSONA_KEY);
    return p === "academic" || p === "indigo" ? p : "engineering";
  };
  const applyPersona = (persona) => {
    const valid = persona === "academic" || persona === "indigo" ? persona : "engineering";
    root.dataset.persona = valid;
    try {
      window.dispatchEvent(new CustomEvent("personachange", { detail: { persona: valid } }));
    } catch {}
  };

  applyTheme(getStoredMode());
  applyPersona(getStoredPersona());
  applyReducedMotion();

  /* -------------------- Global Persona API -------------------- */
  window.__persona = Object.freeze({
    get: () => getStoredPersona(),
    set: (p) => {
      const valid = p === "academic" || p === "indigo" ? p : "engineering";
      safeSet(PERSONA_KEY, valid);
      applyPersona(valid);
    },
    toggle: () => {
      const next = getStoredPersona() === "engineering" ? "academic" : "engineering";
      safeSet(PERSONA_KEY, next);
      applyPersona(next);
      return next;
    },
  });

  /* -------------------- Global Theme API -------------------- */
  window.__theme = Object.freeze({
    getMode: () => getStoredMode(),
    getResolved: () => resolveTheme(getStoredMode()),

    setMode: (mode) => {
      safeSet(
        THEME_KEY,
        mode === "light" || mode === "dark" ? mode : "system"
      );
      applyTheme(getStoredMode());
    },

    toggle: () => {
      const next =
        resolveTheme(getStoredMode()) === "dark"
          ? "light"
          : "dark";
      safeSet(THEME_KEY, next);
      applyTheme(next);
    },

    setReducedMotion: (reduce) => {
      reduce
        ? safeSet(REDUCED_KEY, "reduce")
        : safeRemove(REDUCED_KEY);
      applyReducedMotion();
    },
  });

  /* -------------------- System + Cross-Tab Sync -------------------- */
  const onDarkChange = () => {
    if (getStoredMode() === "system") applyTheme("system");
  };

  const onReducedChange = () => applyReducedMotion();

  try {
    mqDark?.addEventListener?.("change", onDarkChange);
    mqReduced?.addEventListener?.("change", onReducedChange);
    mqCoarse?.addEventListener?.("change", applyReducedMotion);
  } catch {
    mqDark?.addListener?.(onDarkChange);
    mqReduced?.addListener?.(onReducedChange);
    mqCoarse?.addListener?.(applyReducedMotion);
  }

  window.addEventListener("storage", (e) => {
    if (e.key === THEME_KEY) applyTheme(getStoredMode());
    if (e.key === REDUCED_KEY) applyReducedMotion();
  });
})();

/* =====================================================
 * React Mount
 * ===================================================== */
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

/* -------------------- App Ready (CSS Fade-in Hook) -------------------- */
requestAnimationFrame(() => {
  document.documentElement.classList.add("app-ready");
});
