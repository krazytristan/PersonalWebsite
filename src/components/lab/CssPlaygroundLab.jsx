import { useState } from "react";
import { Copy, Check, RotateCcw } from "lucide-react";
import { sounds } from "../../utils/audio";

const DEFAULTS = {
  bgColor: "#14141B",
  textColor: "#F5F4F0",
  radius: 20,
  fontSize: 18,
  fontWeight: "600",
  shadowBlur: 32,
  label: "Interactive CSS Surface",
};

export default function CssPlaygroundLab() {
  const [state, setState] = useState(DEFAULTS);
  const [copied, setCopied] = useState(false);

  const generatedCss = `.lab-surface {\n  background-color: ${state.bgColor};\n  color: ${state.textColor};\n  border-radius: ${state.radius}px;\n  font-size: ${state.fontSize}px;\n  font-weight: ${state.fontWeight};\n  box-shadow: 0 18px ${state.shadowBlur}px -10px rgba(139, 92, 246, 0.45);\n}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedCss);
    sounds.playSuccess();
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleReset = () => {
    sounds.playClick();
    setState(DEFAULTS);
  };

  return (
    <div className="grid lg:grid-cols-12 gap-6 items-start min-w-0 w-full">
      {/* Controls */}
      <div className="lg:col-span-5 min-w-0 w-full space-y-4">
        <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] space-y-3">
          <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400">
            Preview Text
          </label>
          <input
            type="text"
            value={state.label}
            onChange={(e) => setState({ ...state, label: e.target.value })}
            className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-white/10 text-xs font-mono text-brand-text focus:outline-none focus:border-brand-primary"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.08] space-y-2">
            <label className="block text-[11px] font-mono uppercase text-zinc-400">
              Background
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={state.bgColor}
                onChange={(e) => setState({ ...state, bgColor: e.target.value })}
                aria-label="Surface background color"
                className="w-8 h-8 rounded bg-transparent cursor-pointer"
              />
              <span className="text-xs font-mono text-brand-secondaryText">{state.bgColor}</span>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.08] space-y-2">
            <label className="block text-[11px] font-mono uppercase text-zinc-400">
              Text Color
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={state.textColor}
                onChange={(e) => setState({ ...state, textColor: e.target.value })}
                aria-label="Surface text color"
                className="w-8 h-8 rounded bg-transparent cursor-pointer"
              />
              <span className="text-xs font-mono text-brand-secondaryText">{state.textColor}</span>
            </div>
          </div>
        </div>

        {/* Sliders */}
        <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] space-y-4">
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-zinc-400">Border Radius</span>
              <span className="text-brand-primary tabular-nums">{state.radius}px</span>
            </div>
            <input
              type="range"
              min={0}
              max={48}
              value={state.radius}
              onChange={(e) => setState({ ...state, radius: Number(e.target.value) })}
              className="w-full accent-violet-500 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-zinc-400">Font Size</span>
              <span className="text-brand-primary tabular-nums">{state.fontSize}px</span>
            </div>
            <input
              type="range"
              min={12}
              max={32}
              value={state.fontSize}
              onChange={(e) => setState({ ...state, fontSize: Number(e.target.value) })}
              className="w-full accent-violet-500 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-zinc-400">Shadow Blur</span>
              <span className="text-brand-primary tabular-nums">{state.shadowBlur}px</span>
            </div>
            <input
              type="range"
              min={0}
              max={64}
              value={state.shadowBlur}
              onChange={(e) => setState({ ...state, shadowBlur: Number(e.target.value) })}
              className="w-full accent-violet-500 cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-zinc-400 mb-1.5">
              Font Weight
            </label>
            <select
              value={state.fontWeight}
              onChange={(e) => setState({ ...state, fontWeight: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-white/10 text-xs font-mono text-brand-text focus:outline-none focus:border-brand-primary"
            >
              <option value="400">400 — Regular</option>
              <option value="500">500 — Medium</option>
              <option value="600">600 — Semibold</option>
              <option value="700">700 — Bold</option>
              <option value="800">800 — Extrabold</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-primary hover:bg-brand-primary text-brand-onPrimary text-xs font-mono font-semibold transition"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? "Copied CSS!" : "Copy CSS"}</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/[0.1] hover:border-white/25 text-brand-secondaryText text-xs font-mono transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Live Preview + Generated CSS Output */}
      <div className="lg:col-span-7 min-w-0 w-full space-y-4">
        <div className="h-60 rounded-2xl border border-white/[0.08] bg-grid-pattern bg-[#0B0B0F] flex items-center justify-center p-6">
          <div
            className="px-7 py-5 border border-white/15 transition-all duration-150 text-center max-w-full break-words"
            style={{
              backgroundColor: state.bgColor,
              color: state.textColor,
              borderRadius: `${state.radius}px`,
              fontSize: `${state.fontSize}px`,
              fontWeight: state.fontWeight,
              boxShadow: `0 18px ${state.shadowBlur}px -10px rgba(139, 92, 246, 0.45)`,
            }}
          >
            {state.label || "Interactive CSS Surface"}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-zinc-950 border border-white/[0.08]">
          <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-2">
            Generated CSS Output
          </div>
          <pre className="text-xs font-mono text-brand-primary overflow-x-auto leading-relaxed">
            {generatedCss}
          </pre>
        </div>
      </div>
    </div>
  );
}
