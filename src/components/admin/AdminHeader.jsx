import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  Search,
  Plus,
  ArrowUpRight,
  Sun,
  Moon,
  ChevronDown,
  Sliders,
  Terminal,
  LogOut,
} from "lucide-react";
import { ADMIN_TAB_META } from "./adminNavConfig";
import { PUBLIC_PORTFOLIO_URL } from "../../config/siteConfig";

/**
 * Sticky Context & Action Header for Admin CMS
 * Fully theme-aware across Light Mode and Dark Mode.
 */
export default function AdminHeader({
  activeTab,
  isEditingRecord,
  searchQuery,
  onSearchChange,
  onOpenMobileMenu,
  onContextualCreate,
  theme,
  onToggleTheme,
  onNavigateTab,
  onLogout,
}) {
  const [profileOpen, setProfileOpen] = useState(false);
  const searchInputRef = useRef(null);
  const profileRef = useRef(null);

  const meta = ADMIN_TAB_META[activeTab] || ADMIN_TAB_META.overview;

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!profileOpen) return;
    const onClick = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [profileOpen]);

  return (
    <header className="sticky top-0 z-30 h-16 bg-brand-surface/85 dark:bg-[#09090B]/85 backdrop-blur-xl border-b border-brand-border px-4 lg:px-8 flex items-center justify-between gap-4 transition-colors">
      {/* Left Cluster: Mobile Menu + Dynamic Breadcrumbs */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="p-2 rounded-lg border border-brand-border bg-brand-card text-brand-muted hover:text-brand-text lg:hidden shrink-0"
          aria-label="Open admin navigation"
        >
          <Menu className="w-5 h-5" />
        </button>

        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs font-mono truncate"
        >
          <span className="hidden sm:inline text-brand-muted">Admin</span>
          <span className="hidden sm:inline text-brand-border">/</span>
          <span className="hidden md:inline text-brand-muted">{meta.section}</span>
          <span className="hidden md:inline text-brand-border">/</span>
          <span className="font-semibold text-brand-text truncate">
            {meta.title}
          </span>
          {isEditingRecord && (
            <>
              <span className="text-brand-border">/</span>
              <span className="text-emerald-500 font-semibold">Edit Record</span>
            </>
          )}
        </nav>
      </div>

      {/* Center/Right Utility & Quick-Action Cluster */}
      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {/* Global Quick-Search / Command Trigger (Cmd/Ctrl + K) */}
        <div className="hidden sm:flex items-center gap-2 bg-brand-card border border-brand-border hover:border-emerald-500/40 focus-within:border-emerald-500 rounded-lg px-3 py-1.5 transition">
          <Search className="w-3.5 h-3.5 text-brand-muted shrink-0" />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search records, skills, or actions..."
            aria-label="Filter admin records"
            className="w-40 lg:w-56 bg-transparent text-xs text-brand-text placeholder-brand-muted focus:outline-none"
          />
          <kbd className="text-[10px] font-mono text-brand-muted bg-brand-surface border border-brand-border px-1.5 py-0.5 rounded">
            ⌘K
          </kbd>
        </div>

        {/* Primary Contextual CTA Button */}
        <button
          type="button"
          onClick={() => onContextualCreate(meta.ctaActionKey)}
          className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium rounded-lg px-3.5 py-1.5 shadow-sm shadow-emerald-500/20 transition"
        >
          <Plus className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{meta.ctaLabel}</span>
        </button>

        {/* Back to Portfolio / Live Site Preview Link */}
        <a
          href={PUBLIC_PORTFOLIO_URL}
          target="_blank"
          rel="noopener noreferrer"
          title="Back to Portfolio"
          className="hidden md:inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-brand-border bg-brand-card text-xs font-medium text-brand-text hover:border-emerald-500/50 transition"
        >
          <span>Back to Portfolio</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-emerald-500" />
        </a>

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
          title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
          className="p-2 rounded-lg border border-brand-border bg-brand-card text-brand-muted hover:text-brand-text transition"
        >
          {theme === "dark" ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-indigo-500" />
          )}
        </button>

        {/* Admin Profile Dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => setProfileOpen((v) => !v)}
            aria-expanded={profileOpen}
            aria-label="Admin profile menu"
            className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-lg border border-brand-border bg-brand-card hover:border-emerald-500/40 transition"
          >
            <span className="w-6 h-6 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 dark:text-emerald-400 font-mono font-bold text-[10px] flex items-center justify-center">
              TJC
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-brand-muted" />
          </button>

          <AnimatePresence>
            {profileOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.16 }}
                className="absolute right-0 mt-2 w-60 rounded-xl bg-brand-surface dark:bg-[#0B0B0E]/95 backdrop-blur-xl border border-brand-border shadow-2xl p-2 z-50"
              >
                <div className="px-3 py-2.5 border-b border-brand-border mb-1 space-y-1">
                  <div className="text-xs font-bold text-brand-text">
                    Tristan Jorge Cuartero
                  </div>
                  <div className="text-[11px] font-mono text-brand-muted truncate">
                    trstnjorge@gmail.com
                  </div>
                  <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                    System Administrator
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onNavigateTab("settings");
                    setProfileOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-brand-text hover:bg-brand-subtle transition"
                >
                  <Sliders className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Account Settings</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onNavigateTab("logs");
                    setProfileOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-brand-text hover:bg-brand-subtle transition"
                >
                  <Terminal className="w-3.5 h-3.5 text-brand-muted" />
                  <span>Audit Logs</span>
                </button>

                <div className="my-1 border-t border-brand-border" />

                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    onLogout();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-rose-500 hover:bg-rose-500/10 transition"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
