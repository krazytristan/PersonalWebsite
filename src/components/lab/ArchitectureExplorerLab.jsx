import { useState } from "react";
import { motion } from "framer-motion";
import { ZoomIn, ZoomOut, RotateCcw, Server, Database, Cpu, Globe, Shield } from "lucide-react";
import { sounds } from "../../utils/audio";

const NODES = [
  {
    id: "client",
    label: "Client Interface",
    sub: "React 18 • Tailwind",
    x: 22,
    y: 26,
    icon: Globe,
    protocol: "HTTPS / WSS",
    desc: "Responsive SPA delivering optimistic UI feedback, accessible controls, and real-time status views.",
    linksTo: ["gateway"],
  },
  {
    id: "iot",
    label: "Edge IoT Nodes",
    sub: "ESP32 • Ultrasonic",
    x: 22,
    y: 74,
    icon: Cpu,
    protocol: "HTTP / JSON",
    desc: "Microcontroller sensor nodes capturing environmental telemetry with defensive Wi-Fi retry loops.",
    linksTo: ["gateway"],
  },
  {
    id: "gateway",
    label: "API & Auth Gateway",
    sub: "RBAC • Validation",
    x: 50,
    y: 50,
    icon: Shield,
    protocol: "REST / CSRF / SHA-256",
    desc: "Sanitizes requests, enforces role-based access control, and routes domain commands cleanly.",
    linksTo: ["engine"],
  },
  {
    id: "engine",
    label: "Domain Engine",
    sub: "PHP MVC / Node.js",
    x: 78,
    y: 28,
    icon: Server,
    protocol: "ACID Transactions",
    desc: "Executes collision-safe reservation locks, PDF certificate generation, and schedule conflict checks.",
    linksTo: ["database"],
  },
  {
    id: "database",
    label: "Persistence Core",
    sub: "MySQL / Firebase",
    x: 78,
    y: 74,
    icon: Database,
    protocol: "Indexed InnoDB / RTDB",
    desc: "Stores normalized relational schemas, audit trails, and real-time telemetry state.",
    linksTo: [],
  },
];

export default function ArchitectureExplorerLab() {
  const [selectedId, setSelectedId] = useState("gateway");
  const [zoom, setZoom] = useState(1);

  const selected = NODES.find((n) => n.id === selectedId) || NODES[0];

  const handleSelect = (id) => {
    sounds.playClick();
    setSelectedId(id);
  };

  return (
    <div className="grid lg:grid-cols-12 gap-6 items-start min-w-0 w-full">
      {/* Interactive Node Canvas */}
      <div className="lg:col-span-8 min-w-0 w-full space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
            Click any node to inspect connections
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.8, +(z - 0.1).toFixed(2)))}
              aria-label="Zoom out diagram"
              className="p-1.5 rounded-lg glass-subtle text-brand-muted hover:text-brand-text transition"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-[11px] font-mono text-zinc-400 w-12 text-center tabular-nums">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.2, +(z + 0.1).toFixed(2)))}
              aria-label="Zoom in diagram"
              className="p-1.5 rounded-lg glass-subtle text-brand-muted hover:text-brand-text transition"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label="Reset zoom"
              className="p-1.5 rounded-lg glass-subtle text-brand-muted hover:text-brand-text transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="relative h-80 sm:h-96 rounded-2xl bg-[#050507] border border-white/[0.08] bg-grid-pattern overflow-hidden">
          <motion.div
            animate={{ scale: zoom }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="relative w-full h-full origin-center"
          >
            {/* SVG Connections */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              {NODES.flatMap((src) =>
                src.linksTo.map((targetId) => {
                  const dst = NODES.find((n) => n.id === targetId);
                  if (!dst) return null;
                  const isHighlighted =
                    selectedId === src.id || selectedId === dst.id;
                  return (
                    <line
                      key={`${src.id}-${dst.id}`}
                      x1={src.x}
                      y1={src.y}
                      x2={dst.x}
                      y2={dst.y}
                      stroke={
                        isHighlighted
                          ? "rgba(139, 92, 246, 0.85)"
                          : "rgba(255, 255, 255, 0.14)"
                      }
                      strokeWidth={isHighlighted ? "0.8" : "0.4"}
                      strokeDasharray={isHighlighted ? "none" : "1.5 1.5"}
                    />
                  );
                })
              )}
            </svg>

            {/* Clickable Nodes */}
            {NODES.map((node) => {
              const Icon = node.icon;
              const isSelected = selectedId === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => handleSelect(node.id)}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 px-2 sm:px-3 py-1.5 sm:py-2 rounded-xl border text-left transition-all flex items-center gap-1.5 sm:gap-2.5 min-w-[96px] max-w-[138px] sm:max-w-none sm:min-w-[150px] ${
                    isSelected
                      ? "bg-brand-primary/20 border-brand-primary shadow-[0_0_25px_rgba(139,92,246,0.35)] scale-105 z-20"
                      : "bg-zinc-900/90 border-white/10 hover:border-white/30 z-10"
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                      isSelected
                        ? "bg-brand-primary text-brand-onPrimary"
                        : "bg-white/[0.05] text-zinc-400"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold text-brand-text truncate">
                      {node.label}
                    </div>
                    <div className="text-[9px] font-mono text-zinc-400 truncate">
                      {node.sub}
                    </div>
                  </div>
                </button>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Component Inspector Panel */}
      <div className="lg:col-span-4 min-w-0 w-full p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono uppercase tracking-widest text-brand-primary">
            Component Inspector
          </span>
          <span className="px-2 py-0.5 rounded bg-brand-primary/15 text-brand-primary text-[10px] font-mono">
            {selected.protocol}
          </span>
        </div>

        <div>
          <h4 className="text-lg font-bold text-brand-text">{selected.label}</h4>
          <div className="text-xs font-mono text-zinc-400 mt-0.5">{selected.sub}</div>
        </div>

        <p className="text-xs sm:text-sm text-brand-secondaryText leading-relaxed">
          {selected.desc}
        </p>

        <div className="pt-3 border-t border-white/[0.08] space-y-1.5">
          <div className="text-[10px] font-mono uppercase text-zinc-500">
            Downstream Connections
          </div>
          {selected.linksTo.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {selected.linksTo.map((targetId) => {
                const targetNode = NODES.find((n) => n.id === targetId);
                return (
                  <button
                    key={targetId}
                    type="button"
                    onClick={() => handleSelect(targetId)}
                    className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-white/10 hover:border-brand-primary text-[11px] font-mono text-brand-text transition"
                  >
                    → {targetNode?.label}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="text-xs font-mono text-zinc-500">
              Terminal persistence layer
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
