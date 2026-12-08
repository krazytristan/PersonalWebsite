import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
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

/**
 * Sticky Context & Action Header for Admin CMS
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

  // Cmd/Ctrl + K focuses the quick-filter search bar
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

  // Click-outside closes profile popover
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
    <header className="sticky top-0 z-30 h-16 bg-[#09090B]/80 backdrop-blur-xl border-b border-white/[0.08] px-4 lg:px-8 flex items-center justify-between gap-4">
      {/* Left Cluster: Mobile Menu + Dynamic Breadcrumbs */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onOpenMobileMenu}
          className="p-2 rounded-lg border border-white/[0.08] bg-zinc-900/80 text-zinc-300 hover:text-white lg:hidden shrink-0"
          aria-label="Open admin navigation"
        >
          <Menu className="w-5 h-5" />
        </button>

        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs font-mono truncate"
        >
          <span className="hidden sm:inline text-zinc-500">Admin</span>
          <span className="hidden sm:inline text-zinc-700">/</span>
          <span className="hidden md:inline text-zinc-400">{meta.section}</span>
          <span className="hidden md:inline text-zinc-700">/</span>
          <span className="font-semibold text-zinc-100 truncate">
            {meta.title}
          </span>
          {isEditingRecord && (
            <>
              <span className="text-zinc-700">/</span>
              <span className="text-emerald-400 font-semibold">Edit Record</span>
            </>
          )}
        </nav>
      </div>

      {/* Center/Right Utility & Quick-Action Cluster */}
      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {/* Global Quick-Search / Command Trigger (Cmd/Ctrl + K) */}
        <div className="hidden sm:flex items-center gap-2 bg-zinc-900/90 border border-white/[0.08] hover:border-white/20 focus-within:border-emerald-500/60 rounded-lg px-3 py-1.5 transition">
          <Search className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search records, skills, or actions..."
            className="w-40 lg:w-56 bg-transparent text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none"
          />
          <kbd className="text-[10px] font-mono text-zinc-400 bg-zinc-800 border border-white/10 px-1.5 py-0.5 rounded">
            ⌘K
          </kbd>
        </div>

        {/* Primary Contextual CTA Button */}
        <button
          onClick={() => onContextualCreate(meta.ctaActionKey)}
          className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium rounded-lg px-3.5 py-1.5 shadow-sm shadow-emerald-500/20 transition"
        >
          <Plus className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{meta.ctaLabel}</span>
        </button>

        {/* Live Site Preview Link */}
        <Link
          to="/"
          target="_blank"
          rel="noopener noreferrer"
          title="View Live Site"
          className="hidden md:inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-white/[0.08] text-xs font-medium text-zinc-300 hover:text-white hover:border-white/20 transition"
        >
          <span>View Live Site</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />
        </Link>

        {/* Theme Toggle */}
        <button
          onClick={onToggleTheme}
          aria-label="Toggle theme"
          className="p-2 rounded-lg border border-white/[0.08] bg-zinc-900/70 text-zinc-400 hover:text-white transition"
        >
          {theme === "dark" ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-indigo-400" />
          )}
        </button>

        {/* Admin Profile Dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileOpen((v) => !v)}
            aria-expanded={profileOpen}
            aria-label="Admin profile menu"
            className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-lg border border-white/[0.08] bg-zinc-900/70 hover:border-white/20 transition"
          >
            <span className="w-6 h-6 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-mono font-bold text-[10px] flex items-center justify-center">
              TJC
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
          </button>

          <AnimatePresence>
            {profileOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.16 }}
                className="absolute right-0 mt-2 w-60 rounded-xl bg-[#0B0B0E]/95 backdrop-blur-xl border border-white/[0.1] shadow-2xl p-2 z-50"
              >
                <div className="px-3 py-2.5 border-b border-white/[0.08] mb-1 space-y-1">
                  <div className="text-xs font-bold text-zinc-100">
                    Tristan Jorge Cuartero
                  </div>
                  <div className="text-[11px] font-mono text-zinc-400 truncate">
                    tristan@nexgen.ph
                  </div>
                  <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    System Administrator
                  </span>
                </div>

                <button
                  onClick={() => {
                    onNavigateTab("settings");
                    setProfileOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-zinc-300 hover:bg-white/[0.05] hover:text-white transition"
                >
                  <Sliders className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Account Settings</span>
                </button>

                <button
                  onClick={() => {
                    onNavigateTab("logs");
                    setProfileOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-zinc-300 hover:bg-white/[0.05] hover:text-white transition"
                >
                  <Terminal className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Audit Logs</span>
                </button>

                <div className="my-1 border-t border-white/[0.08]" />

                <button
                  onClick={() => {
                    setProfileOpen(false);
                    onLogout();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-rose-400 hover:bg-rose-500/10 transition"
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
