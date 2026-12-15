import { useState, useRef, useEffect } from "react";
import { Terminal as TerminalIcon } from "lucide-react";
import { sounds } from "../../utils/audio";

const PRESET_COMMANDS = ["help", "about", "skills", "projects", "contact", "clear"];

const COMMAND_RESPONSES = {
  help: `Available simulated commands:
  about     — Identity, education & teaching background
  skills    — Full-stack, backend, database & IoT stack
  projects  — Production academic & civic software platforms
  contact   — Direct email & social profiles
  status    — Lab & portfolio environment status
  clear     — Clear terminal buffer`,
  about: `TRISTAN JORGE CUARTERO (TJC)
  Role:      Systems Architect | Full-Stack Engineer | IT Educator
  Education: BS Computer Science — Batangas State University – Alangilan
  Faculty:   IT Instructor — AMA Computer College – Lipa Campus (Sept 2024–Present)`,
  skills: `TECHNICAL ARSENAL:
  Frontend:  React 18, TypeScript, Tailwind CSS, Framer Motion, Vite
  Backend:   PHP (MVC / Laravel), Node.js, Express, Python, REST APIs
  Database:  MySQL 8.0 (ACID Transactions), Firebase Realtime DB
  Hardware:  ESP32 C++, Ultrasonic Sensors, Optical Barcode / RFID`,
  projects: `SELECTED SYSTEMS:
  01. iLab Workstation & Reservation Platform (PHP / MySQL / AJAX)
  02. Barangay Cloud ERP & E-Certificates (PHP / MySQL / FPDF / PHPMailer)
  03. LibrarySys Optical Attendance & Inventory (JS / PHP / MySQL)
  04. AMATrack Academic Telemetry & Scheduling (JS / PHP / MySQL)
  05. WiFi Connect IoT Telemetry Platform (ESP32 / C++ / Firebase)`,
  contact: `DIRECT CHANNELS:
  Email:    trstnjorge@gmail.com
  GitHub:   https://github.com/krazytristan
  LinkedIn: https://www.linkedin.com/in/tristan-jorge-cuartero/
  Location: Lipa City, Batangas, Philippines (GMT+8)`,
  status: `DIGITAL LAB — ONLINE
  Mode:     Simulated Portfolio Shell (Safe Client-Side)
  Version:  TJC Architecture Console v2.0`,
};

export default function InteractiveTerminalLab() {
  const [input, setInput] = useState("");
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [entries, setEntries] = useState([
    {
      id: "boot",
      cmd: null,
      output: "TJC Portfolio Terminal [Simulated]. Type 'help' or click a command pill below.",
    },
  ]);

  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [entries]);

  const runCommand = (raw) => {
    const clean = raw.trim().toLowerCase();
    if (!clean) return;
    sounds.playClick();

    setCmdHistory((prev) => [clean, ...prev]);
    setHistoryIdx(-1);
    setInput("");

    if (clean === "clear") {
      setEntries([]);
      return;
    }

    const response =
      COMMAND_RESPONSES[clean] ||
      `Command not found: '${clean}'. Type 'help' to see available portfolio commands.`;

    setEntries((prev) => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        cmd: clean,
        output: response,
        isError: !COMMAND_RESPONSES[clean],
      },
    ]);
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const next = Math.min(historyIdx + 1, cmdHistory.length - 1);
      setHistoryIdx(next);
      setInput(cmdHistory[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput("");
      } else {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(cmdHistory[next]);
      }
    }
  };

  return (
    <div className="space-y-4">
      {/* Quick Command Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-mono text-zinc-500 mr-1">PRESETS:</span>
        {PRESET_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => runCommand(cmd)}
            className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-brand-primary/20 border border-white/[0.08] hover:border-brand-primary/50 text-xs font-mono text-brand-secondaryText hover:text-brand-onPrimary transition"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Terminal Screen */}
      <div className="rounded-2xl bg-[#050507] border border-white/[0.1] overflow-hidden shadow-inner">
        <div className="px-4 py-2.5 bg-zinc-900/80 border-b border-white/[0.08] flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="text-[11px] font-mono text-zinc-400 flex items-center gap-1.5">
            <TerminalIcon className="w-3 h-3 text-brand-primary" />
            tjc@digital-lab:~
          </span>
        </div>

        <div
          ref={scrollRef}
          className="p-4 h-72 overflow-y-auto font-mono text-xs sm:text-[13px] space-y-3"
        >
          {entries.length === 0 && (
            <div className="text-zinc-600 italic">
              Buffer cleared. Type &apos;help&apos; to continue.
            </div>
          )}

          {entries.map((entry) => (
            <div key={entry.id} className="space-y-1">
              {entry.cmd && (
                <div className="flex items-center gap-2 text-brand-text">
                  <span className="text-brand-primary">tristan@lab:~$</span>
                  <span>{entry.cmd}</span>
                </div>
              )}
              <pre
                className={`whitespace-pre-wrap leading-relaxed ${
                  entry.isError ? "text-amber-400" : "text-zinc-400"
                }`}
              >
                {entry.output}
              </pre>
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
          }}
          className="px-3 sm:px-4 py-3 border-t border-white/[0.08] bg-zinc-950 flex items-center gap-2 min-w-0"
        >
          <span className="text-[11px] sm:text-xs font-mono text-brand-primary shrink-0">
            tristan@lab:~$
          </span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command (e.g. help, about)..."
            aria-label="Simulated terminal command input"
            className="min-w-0 w-full flex-1 bg-transparent text-xs font-mono text-brand-text placeholder-zinc-600 focus:outline-none"
          />
          <button
            type="submit"
            className="px-3 py-1 rounded-lg bg-brand-primary hover:bg-brand-primary text-brand-onPrimary text-[11px] font-mono font-semibold transition shrink-0"
          >
            Run
          </button>
        </form>
      </div>
    </div>
  );
}
