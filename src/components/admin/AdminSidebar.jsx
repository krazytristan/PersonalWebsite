import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  X,
  LogOut,
  HardDrive,
} from "lucide-react";

/**
 * Collapsible Command Rail (Desktop lg+) & Backdrop-Blurred Slide-Over Drawer (Mobile < lg)
 */
export default function AdminSidebar({
  navSections,
  activeTab,
  onSelectTab,
  sidebarCollapsed,
  onToggleCollapse,
  mobileMenuOpen,
  onCloseMobile,
  storageUsageKB,
  onLogout,
}) {
  // Body scroll lock when mobile drawer is open
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (mobileMenuOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [mobileMenuOpen]);

  return (
    <>
      {/* ================= DESKTOP COLLAPSIBLE COMMAND RAIL (lg+) ================= */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarCollapsed ? 76 : 256 }}
        transition={{ type: "spring", stiffness: 320, damping: 32 }}
        className="hidden lg:flex flex-col shrink-0 bg-[#0B0B0E] border-r border-white/[0.08] z-30 select-none relative"
      >
        {/* Floating Edge Collapse Button */}
        <button
          onClick={onToggleCollapse}
          title={sidebarCollapsed ? "Expand command rail" : "Collapse command rail"}
          aria-label={sidebarCollapsed ? "Expand command rail" : "Collapse command rail"}
          className="absolute -right-3 top-7 z-40 w-6 h-6 rounded-full bg-zinc-900 border border-white/[0.12] hover:border-emerald-500/60 hover:scale-110 text-zinc-400 hover:text-emerald-400 flex items-center justify-center shadow-lg transition"
        >
          {sidebarCollapsed ? (
            <ChevronRight className="w-3.5 h-3.5" />
          ) : (
            <ChevronLeft className="w-3.5 h-3.5" />
          )}
        </button>

        {/* Dual-Identity Brand Header */}
        <div className="h-16 px-4 border-b border-white/[0.08] flex items-center gap-3 overflow-hidden">
          <Link
            to="/"
            title="TC / NEXGEN — View Portfolio"
            className="flex items-center gap-3 group min-w-0"
          >
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-600 p-[1px] shrink-0 shadow-md shadow-emerald-500/20">
              <div className="w-full h-full rounded-[11px] bg-[#0B0B0E] flex items-center justify-center text-emerald-400 font-mono font-black text-[11px] group-hover:scale-105 transition">
                TJC
              </div>
              <span
                className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-[#0B0B0E] animate-pulse"
                title="Vault Sync Online"
              />
            </div>

            {!sidebarCollapsed && (
              <div className="flex flex-col min-w-0">
                <span className="font-bold text-sm tracking-tight text-zinc-100 truncate">
                  PORTFOLIO OS
                </span>
                <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase truncate">
                  v2.0 • ADMIN CMS
                </span>
              </div>
            )}
          </Link>
        </div>

        {/* Grouped Navigation */}
        <div className="flex-1 overflow-y-auto px-3 py-5 space-y-6">
          {navSections.map((section) => (
            <div key={section.title} className="space-y-1">
              {!sidebarCollapsed && (
                <div className="px-3 pb-1 text-[10px] font-mono font-semibold tracking-widest uppercase text-zinc-500">
                  {section.title}
                </div>
              )}

              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onSelectTab(item.id)}
                    className={`relative w-full flex items-center ${
                      sidebarCollapsed
                        ? "justify-center px-0 py-2.5"
                        : "justify-between px-3 py-2"
                    } rounded-xl text-xs font-medium transition-colors group ${
                      isActive
                        ? "text-white"
                        : "text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.03]"
                    }`}
                  >
                    {isActive && (
                      <>
                        <motion.div
                          layoutId="admin-sidebar-active"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          className="absolute inset-0 rounded-xl bg-white/[0.06] border border-white/[0.08] z-0"
                        />
                        <motion.span
                          layoutId="admin-sidebar-glow-bar"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-emerald-500 rounded-r-full shadow-[0_0_12px_rgba(16,185,129,0.85)] z-20"
                        />
                      </>
                    )}

                    {/* Zero-delay floating tooltip when collapsed */}
                    {sidebarCollapsed && (
                      <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-75 absolute left-full ml-3 px-2.5 py-1 rounded-lg bg-zinc-900 border border-white/[0.12] text-zinc-100 text-[11px] font-mono whitespace-nowrap shadow-xl z-50">
                        {item.label}
                      </span>
                    )}

                    <div className="relative z-10 flex items-center gap-3 min-w-0">
                      <Icon
                        className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-105 ${
                          isActive
                            ? "text-emerald-400"
                            : "text-zinc-400 group-hover:text-zinc-100"
                        }`}
                      />
                      {!sidebarCollapsed && (
                        <span className="truncate">{item.label}</span>
                      )}
                    </div>

                    {!sidebarCollapsed &&
                      item.badge !== null &&
                      item.badge !== undefined && (
                        <div className="relative z-10 flex items-center gap-1.5">
                          {item.hasPulse && (
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                          )}
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold tabular-nums ${
                              isActive
                                ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                                : "bg-white/[0.04] text-zinc-400 border border-white/[0.08]"
                            }`}
                          >
                            {item.badge}
                          </span>
                        </div>
                      )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Sidebar Footer: Environment & Vault Sync Status */}
        <div className="p-3 border-t border-white/[0.08]">
          {!sidebarCollapsed ? (
            <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="flex items-center gap-2 text-zinc-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Vault Sync: Online</span>
                </span>
                <span className="text-zinc-500 tabular-nums">{storageUsageKB} KB</span>
              </div>
              <div className="w-full h-1 rounded-full bg-zinc-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full"
                  style={{
                    width: `${Math.min(100, (parseFloat(storageUsageKB) / 5120) * 100 * 40)}%`,
                  }}
                />
              </div>
            </div>
          ) : (
            <div
              title={`Vault Sync: Online (${storageUsageKB} KB)`}
              className="w-10 h-10 mx-auto rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center relative"
            >
              <HardDrive className="w-4 h-4 text-emerald-400" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            </div>
          )}
        </div>
      </motion.aside>

      {/* ================= MOBILE SLIDE-OVER DRAWER (< lg) ================= */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 lg:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 26, stiffness: 240 }}
              className="fixed inset-y-0 left-0 w-72 bg-[#0B0B0E] border-r border-white/[0.08] z-50 p-4 flex flex-col justify-between lg:hidden shadow-2xl overflow-y-auto"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-600 p-[1px]">
                      <div className="w-full h-full rounded-[11px] bg-[#0B0B0E] flex items-center justify-center text-emerald-400 font-mono font-black text-[11px]">
                        TJC
                      </div>
                    </div>
                    <div>
                      <div className="font-bold text-sm text-zinc-100">PORTFOLIO OS</div>
                      <div className="text-[10px] font-mono text-emerald-400 uppercase">
                        v2.0 • ADMIN CMS
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={onCloseMobile}
                    aria-label="Close navigation drawer"
                    className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-4">
                  {navSections.map((sec) => (
                    <div key={sec.title} className="space-y-1">
                      <div className="text-[10px] font-mono font-semibold tracking-widest uppercase text-zinc-500 px-2">
                        {sec.title}
                      </div>
                      {sec.items.map((item) => {
                        const Icon = item.icon;
                        const isActive = activeTab === item.id;
                        return (
                          <button
                            key={item.id}
                            onClick={() => {
                              onSelectTab(item.id);
                              onCloseMobile();
                            }}
                            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition ${
                              isActive
                                ? "bg-white/[0.08] text-white border border-white/[0.1]"
                                : "text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.04]"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <Icon
                                className={`w-4 h-4 ${
                                  isActive ? "text-emerald-400" : "text-zinc-400"
                                }`}
                              />
                              <span>{item.label}</span>
                            </div>
                            {item.badge !== null && item.badge !== undefined && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold tabular-nums bg-white/[0.06] text-zinc-200">
                                {item.badge}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.08] mt-4">
                <button
                  onClick={onLogout}
                  className="w-full py-2.5 rounded-xl border border-rose-500/30 text-rose-400 hover:bg-rose-500/10 font-semibold text-xs flex items-center justify-center gap-2 transition"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
