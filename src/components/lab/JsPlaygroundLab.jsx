import { useState } from "react";
import { Play, RotateCcw, Terminal } from "lucide-react";
import { sounds } from "../../utils/audio";

const SNIPPETS = [
  {
    id: "binary-search",
    title: "Binary Search (O(log n))",
    paramLabel: "Target Number (from [4, 12, 19, 27, 38, 45, 62])",
    defaultParam: "38",
    code: `function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1, steps = 0;
  while (left <= right) {
    steps++;
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return { index: mid, steps };
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return { index: -1, steps };
}`,
    execute: (param) => {
      const arr = [4, 12, 19, 27, 38, 45, 62];
      const target = Number(param);
      const logs = [`Input array: [${arr.join(", ")}]`, `Searching for: ${target}`];
      let left = 0;
      let right = arr.length - 1;
      let steps = 0;
      while (left <= right) {
        steps++;
        const mid = Math.floor((left + right) / 2);
        logs.push(`Step ${steps}: mid index=${mid}, value=${arr[mid]}`);
        if (arr[mid] === target) {
          logs.push(`Result: Found at index ${mid} in ${steps} steps.`);
          return logs;
        }
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
      }
      logs.push(`Result: Target ${target} not found (${steps} steps).`);
      return logs;
    },
  },
  {
    id: "slot-allocator",
    title: "Conflict-Safe Slot Check",
    paramLabel: "Requested Hour (8 to 17)",
    defaultParam: "10",
    code: `const bookedSlots = [9, 11, 14];
function reserveSlot(hour) {
  if (bookedSlots.includes(hour)) {
    return { ok: false, reason: "COLLISION_DETECTED" };
  }
  return { ok: true, slot: \`\${hour}:00\`, lock: "ACID_GRANTED" };
}`,
    execute: (param) => {
      const bookedSlots = [9, 11, 14];
      const hour = Number(param);
      if (Number.isNaN(hour) || hour < 8 || hour > 17) {
        return ["Validation Error: Enter an hour between 8 and 17."];
      }
      const logs = [`Existing locks: [${bookedSlots.map((h) => `${h}:00`).join(", ")}]`];
      if (bookedSlots.includes(hour)) {
        logs.push(`Status: COLLISION_DETECTED at ${hour}:00 — booking rejected.`);
      } else {
        logs.push(`Status: ACID_GRANTED — slot ${hour}:00 reserved with 0 collisions.`);
      }
      return logs;
    },
  },
  {
    id: "array-pipeline",
    title: "Functional Data Pipeline",
    paramLabel: "Minimum Score Filter (0 to 100)",
    defaultParam: "85",
    code: `const scores = [78, 84, 91, 95, 88, 72];
const passed = scores.filter((s) => s >= minScore);
const avg = passed.reduce((a, b) => a + b, 0) / (passed.length || 1);`,
    execute: (param) => {
      const scores = [78, 84, 91, 95, 88, 72];
      const min = Number(param) || 0;
      const passed = scores.filter((s) => s >= min);
      const avg =
        passed.length > 0
          ? (passed.reduce((a, b) => a + b, 0) / passed.length).toFixed(1)
          : "0.0";
      return [
        `Dataset: [${scores.join(", ")}]`,
        `Filter >= ${min}: [${passed.join(", ")}] (${passed.length} items)`,
        `Computed Average: ${avg}`,
      ];
    },
  },
];

export default function JsPlaygroundLab() {
  const [selectedId, setSelectedId] = useState(SNIPPETS[0].id);
  const current = SNIPPETS.find((s) => s.id === selectedId) || SNIPPETS[0];

  const [paramValue, setParamValue] = useState(current.defaultParam);
  const [outputLines, setOutputLines] = useState(() =>
    current.execute(current.defaultParam)
  );

  const selectSnippet = (snippet) => {
    sounds.playClick();
    setSelectedId(snippet.id);
    setParamValue(snippet.defaultParam);
    setOutputLines(snippet.execute(snippet.defaultParam));
  };

  const handleRun = () => {
    sounds.playSuccess();
    setOutputLines(current.execute(paramValue));
  };

  const handleReset = () => {
    sounds.playClick();
    setParamValue(current.defaultParam);
    setOutputLines(current.execute(current.defaultParam));
  };

  return (
    <div className="space-y-4">
      {/* Safe Snippet Selector */}
      <div className="flex flex-wrap gap-2">
        {SNIPPETS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => selectSnippet(s)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition ${
              selectedId === s.id
                ? "bg-brand-primary text-brand-onPrimary border-brand-primary"
                : "bg-white/[0.03] border-white/[0.08] text-brand-secondaryText hover:border-white/20"
            }`}
          >
            {s.title}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-5 items-start min-w-0 w-full">
        {/* Read-only Predefined Code + Safe Parameter Input */}
        <div className="lg:col-span-7 min-w-0 w-full space-y-3">
          <div className="p-4 rounded-2xl bg-[#050507] border border-white/[0.08]">
            <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-2">
              Isolated Safe Demonstration
            </div>
            <pre className="text-xs font-mono text-brand-text overflow-x-auto leading-relaxed">
              {current.code}
            </pre>
          </div>

          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] flex flex-col sm:flex-row sm:items-end gap-3">
            <div className="flex-1">
              <label className="block text-[11px] font-mono text-zinc-400 mb-1.5">
                {current.paramLabel}
              </label>
              <input
                type="text"
                value={paramValue}
                onChange={(e) => setParamValue(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-white/10 text-xs font-mono text-brand-text focus:outline-none focus:border-brand-primary"
              />
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleRun}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono font-semibold transition"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Run</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/[0.1] hover:border-white/25 text-brand-secondaryText text-xs font-mono transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>

        {/* Console Output Panel */}
        <div className="lg:col-span-5 min-w-0 w-full rounded-2xl bg-[#050507] border border-white/[0.08] p-4 min-h-[210px] flex flex-col">
          <div className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 flex items-center gap-1.5 pb-2.5 mb-3 border-b border-white/[0.08]">
            <Terminal className="w-3.5 h-3.5" />
            <span>Console Output</span>
          </div>
          <div className="font-mono text-xs space-y-2 text-brand-secondaryText">
            {outputLines.map((line, i) => (
              <div key={i} className="leading-relaxed">
                <span className="text-zinc-600 mr-2">&gt;</span>
                <span>{line}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
