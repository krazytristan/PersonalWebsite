import { useState, useEffect, useRef } from "react";
import { RotateCcw, Shuffle, CheckCircle2 } from "lucide-react";
import { sounds } from "../../utils/audio";

const CHALLENGES = [
  "Systems architecture turns complex domain rules into predictable, resilient software platforms.",
  "Clean interfaces pair intentional typography with fast feedback and zero unnecessary friction.",
  "Great engineering balances relational integrity, defensive error handling, and human-centered design.",
  "Teaching computer science connects theoretical foundations directly to practical full-stack systems.",
];

export default function TypingTestLab() {
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [typed, setTyped] = useState("");
  const [startTime, setStartTime] = useState(null);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [finished, setFinished] = useState(false);
  const inputRef = useRef(null);

  const target = CHALLENGES[challengeIdx];

  useEffect(() => {
    if (!startTime || finished) return;
    const id = window.setInterval(() => {
      setElapsedSec(Math.max(1, Math.floor((Date.now() - startTime) / 1000)));
    }, 250);
    return () => window.clearInterval(id);
  }, [startTime, finished]);

  const handleChange = (e) => {
    const val = e.target.value;
    if (finished) return;

    if (!startTime && val.length > 0) {
      setStartTime(Date.now());
    }

    setTyped(val);

    if (val.length >= target.length) {
      const totalSec = Math.max(1, Math.round((Date.now() - (startTime || Date.now())) / 1000));
      setElapsedSec(totalSec);
      setFinished(true);
      sounds.playSuccess();
    }
  };

  const resetTest = (nextIdx = challengeIdx) => {
    sounds.playClick();
    setChallengeIdx(nextIdx);
    setTyped("");
    setStartTime(null);
    setElapsedSec(0);
    setFinished(false);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const nextChallenge = () => {
    const next = (challengeIdx + 1) % CHALLENGES.length;
    resetTest(next);
  };

  // Metrics
  const correctChars = typed
    .split("")
    .filter((ch, i) => ch === target[i]).length;
  const accuracy =
    typed.length > 0 ? Math.round((correctChars / typed.length) * 100) : 100;
  const minutes = Math.max(elapsedSec, 1) / 60;
  const wpm =
    startTime && typed.length > 0
      ? Math.round(correctChars / 5 / minutes)
      : 0;

  return (
    <div className="space-y-5">
      {/* Live Telemetry Bar */}
      <div className="grid grid-cols-3 gap-3">
        <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.08]">
          <div className="text-[10px] font-mono uppercase text-zinc-500">Speed</div>
          <div className="text-xl sm:text-2xl font-bold font-mono text-brand-primary tabular-nums">
            {wpm} <span className="text-xs text-zinc-500">WPM</span>
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.08]">
          <div className="text-[10px] font-mono uppercase text-zinc-500">Accuracy</div>
          <div className="text-xl sm:text-2xl font-bold font-mono text-emerald-400 tabular-nums">
            {accuracy}%
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.08]">
          <div className="text-[10px] font-mono uppercase text-zinc-500">Timer</div>
          <div className="text-xl sm:text-2xl font-bold font-mono text-brand-text tabular-nums">
            {elapsedSec}s
          </div>
        </div>
      </div>

      {/* Challenge Prompt with Character-by-Character Highlighting */}
      <div className="p-5 rounded-2xl bg-zinc-950 border border-white/[0.08] font-mono text-sm sm:text-base leading-relaxed select-none">
        {target.split("").map((char, idx) => {
          let cls = "text-zinc-500";
          if (idx < typed.length) {
            cls = typed[idx] === char ? "text-emerald-400" : "text-rose-400 bg-rose-500/15 rounded";
          } else if (idx === typed.length) {
            cls = "text-white underline decoration-violet-400 underline-offset-4";
          }
          return (
            <span key={idx} className={cls}>
              {char}
            </span>
          );
        })}
      </div>

      {/* Input Area */}
      <textarea
        ref={inputRef}
        rows={3}
        value={typed}
        onChange={handleChange}
        disabled={finished}
        placeholder="Start typing the prompt above to begin the timer..."
        className="w-full p-4 rounded-xl bg-zinc-900/90 border border-white/10 text-sm font-mono text-brand-text placeholder-zinc-500 focus:outline-none focus:border-brand-primary disabled:opacity-60"
      />

      {finished && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-emerald-300">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>
              Challenge complete: {wpm} WPM at {accuracy}% accuracy in {elapsedSec}s.
            </span>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => resetTest(challengeIdx)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-primary hover:bg-brand-primary text-brand-onPrimary text-xs font-mono font-semibold transition"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Restart</span>
        </button>

        <button
          type="button"
          onClick={nextChallenge}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/[0.1] hover:border-white/25 text-brand-secondaryText text-xs font-mono transition"
        >
          <Shuffle className="w-3.5 h-3.5" />
          <span>New Challenge</span>
        </button>
      </div>
    </div>
  );
}
