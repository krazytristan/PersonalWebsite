import { useState } from "react";
import { Copy, Check, Shuffle, RotateCcw } from "lucide-react";
import { sounds } from "../../utils/audio";

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return { r: 139, g: 92, b: 246 };
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

function rgbToHsl(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      default:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

const DEFAULT_PRIMARY = "#8B5CF6";
const DEFAULT_SECONDARY = "#3B82F6";

export default function ColorStudioLab() {
  const [primaryHex, setPrimaryHex] = useState(DEFAULT_PRIMARY);
  const [secondaryHex, setSecondaryHex] = useState(DEFAULT_SECONDARY);
  const [angle, setAngle] = useState(135);
  const [copiedKey, setCopiedKey] = useState("");

  const rgb = hexToRgb(primaryHex);
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);

  const rgbString = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
  const hslString = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
  const gradientCss = `linear-gradient(${angle}deg, ${primaryHex}, ${secondaryHex})`;

  const handleCopy = (label, value) => {
    navigator.clipboard.writeText(value);
    sounds.playSuccess();
    setCopiedKey(label);
    setTimeout(() => setCopiedKey(""), 1800);
  };

  const handleRandomize = () => {
    sounds.playPop();
    const randomHex = () =>
      "#" +
      Math.floor(Math.random() * 0xffffff)
        .toString(16)
        .padStart(6, "0")
        .toUpperCase();
    setPrimaryHex(randomHex());
    setSecondaryHex(randomHex());
    setAngle(Math.floor(Math.random() * 360));
  };

  const handleReset = () => {
    sounds.playClick();
    setPrimaryHex(DEFAULT_PRIMARY);
    setSecondaryHex(DEFAULT_SECONDARY);
    setAngle(135);
  };

  return (
    <div className="grid lg:grid-cols-12 gap-6 items-start min-w-0 w-full">
      {/* Controls */}
      <div className="lg:col-span-6 min-w-0 w-full space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="min-w-0 p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] space-y-2.5">
            <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400">
              Primary Color
            </label>
            <div className="flex items-center gap-3 min-w-0">
              <input
                type="color"
                value={primaryHex}
                onChange={(e) => setPrimaryHex(e.target.value.toUpperCase())}
                aria-label="Primary color picker"
                className="w-10 h-10 shrink-0 rounded-lg bg-transparent border border-white/15 cursor-pointer"
              />
              <input
                type="text"
                value={primaryHex}
                onChange={(e) => setPrimaryHex(e.target.value.toUpperCase())}
                className="min-w-0 w-full flex-1 px-3 py-2 rounded-lg bg-zinc-900 border border-white/10 text-xs font-mono text-brand-text focus:outline-none focus:border-brand-primary"
              />
            </div>
          </div>

          <div className="min-w-0 p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] space-y-2.5">
            <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400">
              Gradient Stop
            </label>
            <div className="flex items-center gap-3 min-w-0">
              <input
                type="color"
                value={secondaryHex}
                onChange={(e) => setSecondaryHex(e.target.value.toUpperCase())}
                aria-label="Secondary gradient color picker"
                className="w-10 h-10 shrink-0 rounded-lg bg-transparent border border-white/15 cursor-pointer"
              />
              <input
                type="text"
                value={secondaryHex}
                onChange={(e) => setSecondaryHex(e.target.value.toUpperCase())}
                className="min-w-0 w-full flex-1 px-3 py-2 rounded-lg bg-zinc-900 border border-white/10 text-xs font-mono text-brand-text focus:outline-none focus:border-brand-primary"
              />
            </div>
          </div>
        </div>

        {/* Angle Slider */}
        <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] space-y-2">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-zinc-400 uppercase">Gradient Angle</span>
            <span className="text-brand-primary font-bold tabular-nums">{angle}°</span>
          </div>
          <input
            type="range"
            min={0}
            max={360}
            value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
            aria-label="Gradient angle"
            className="w-full accent-violet-500 cursor-pointer"
          />
        </div>

        {/* Values + Copy */}
        <div className="space-y-2">
          {[
            { label: "HEX", value: primaryHex },
            { label: "RGB", value: rgbString },
            { label: "HSL", value: hslString },
            { label: "GRADIENT", value: gradientCss },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-zinc-900/80 border border-white/[0.08]"
            >
              <div className="min-w-0 flex items-center gap-3">
                <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 w-16 shrink-0">
                  {row.label}
                </span>
                <span className="text-xs font-mono text-brand-text truncate">
                  {row.value}
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(row.label, row.value)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] text-[11px] font-mono text-brand-secondaryText transition shrink-0"
              >
                {copiedKey === row.label ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleRandomize}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-primary hover:bg-brand-primary text-brand-onPrimary text-xs font-mono font-semibold transition"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Random Palette</span>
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

      {/* Live Preview */}
      <div className="lg:col-span-6 min-w-0 w-full space-y-4">
        <div
          className="relative h-64 sm:h-72 rounded-2xl border border-white/15 p-6 flex flex-col justify-between shadow-2xl transition-all duration-300"
          style={{ background: gradientCss }}
        >
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-black/35 backdrop-blur-md text-[11px] font-mono text-white border border-white/15">
              LIVE GRADIENT PREVIEW
            </span>
            <span className="px-2.5 py-1 rounded-full bg-black/35 backdrop-blur-md text-[11px] font-mono text-white">
              {angle}°
            </span>
          </div>

          <div className="p-4 rounded-xl bg-black/40 backdrop-blur-md border border-white/15 text-white">
            <div className="text-xs font-mono opacity-80">
              {primaryHex} → {secondaryHex}
            </div>
            <div className="text-lg font-bold tracking-tight mt-0.5">
              Digital Lab Surface Token
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div
            className="h-20 rounded-xl border border-white/10 p-3 flex items-end"
            style={{ backgroundColor: primaryHex }}
          >
            <span className="px-2 py-0.5 rounded bg-black/45 text-[11px] font-mono text-white">
              {primaryHex}
            </span>
          </div>
          <div
            className="h-20 rounded-xl border border-white/10 p-3 flex items-end"
            style={{ backgroundColor: secondaryHex }}
          >
            <span className="px-2 py-0.5 rounded bg-black/45 text-[11px] font-mono text-white">
              {secondaryHex}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
