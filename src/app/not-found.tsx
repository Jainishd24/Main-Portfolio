"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Terminal, ShieldAlert, CornerDownLeft, Sparkles } from "lucide-react";

export default function NotFound() {
  const router = useRouter();
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([
    "JainishDevpuraOS v2.0 - Boot diagnostics completed.",
    "ERROR 404: Requested resource could not be located.",
    "Type 'help' to view available system routes."
  ]);
  const consoleEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    consoleEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    const newHistory = [...history, `guest@jainish.dev:~$ ${input}`];

    switch (cmd) {
      case "help":
        newHistory.push(
          "Available Commands:",
          "  home      - Route to main home workspace.",
          "  about     - Navigate to biography profile details.",
          "  projects  - Explore custom full-stack/AI creations.",
          "  clear     - Wipe console history logs.",
          "  whoami    - Display session details."
        );
        break;
      case "home":
        newHistory.push("Redirecting to root main workspace...");
        setTimeout(() => router.push("/"), 800);
        break;
      case "about":
        newHistory.push("Redirecting to profile biography...");
        setTimeout(() => router.push("/#about"), 800);
        break;
      case "projects":
        newHistory.push("Redirecting to portfolio projects...");
        setTimeout(() => router.push("/#projects"), 800);
        break;
      case "clear":
        setHistory([]);
        setInput("");
        return;
      case "whoami":
        newHistory.push(
          "guest_session: devpura-recruiter-node",
          "access_level: public_read",
          "agent_status: searching_opportunities"
        );
        break;
      default:
        newHistory.push(`Command not recognized: '${cmd}'. Type 'help' for diagnostics.`);
    }

    setHistory(newHistory);
    setInput("");
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#030712] text-slate-100 flex items-center justify-center p-6 select-none font-mono">
      <div className="max-w-2xl w-full glass-panel rounded-2xl shadow-2xl border border-white/10 overflow-hidden flex flex-col max-h-[75vh]">
        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b border-white/5 bg-slate-950/40 px-4 py-3.5 select-none">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <span className="w-3 h-3 rounded-full bg-green-500/80" />
            <span className="text-xs text-slate-400 font-bold ml-2 flex items-center gap-1.5">
              <Terminal size={14} className="text-brand-cyan" />
              Terminal Diagnostic Console
            </span>
          </div>
          <span className="text-[10px] text-slate-500">status: 404_error</span>
        </div>

        {/* Console logs */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2 text-xs sm:text-sm text-slate-400">
          <div className="flex items-center gap-2 text-red-500 bg-red-500/5 border border-red-500/10 p-3 rounded-xl mb-4">
            <ShieldAlert size={18} className="shrink-0 animate-pulse" />
            <span className="font-bold">FILE_NOT_FOUND: Route pointer mismatch resolved to invalid workspace node.</span>
          </div>

          {history.map((log, idx) => (
            <div key={idx} className="leading-relaxed whitespace-pre-wrap">
              {log.startsWith("guest@jainish.dev") ? (
                <span className="text-white">{log}</span>
              ) : log.startsWith("  ") ? (
                <span className="text-slate-500 font-medium">{log}</span>
              ) : (
                <span className="text-slate-300">{log}</span>
              )}
            </div>
          ))}
          <div ref={consoleEndRef} />
        </div>

        {/* Input prompt footer */}
        <form onSubmit={handleCommandSubmit} className="border-t border-white/5 bg-slate-950/20 px-4 py-3 flex items-center gap-2">
          <span className="text-brand-cyan font-bold select-none text-xs sm:text-sm">guest@jainish.dev:~$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full bg-transparent text-xs sm:text-sm text-white focus:outline-none placeholder-slate-600 caret-brand-cyan"
            placeholder="Type 'help' and press Enter..."
            autoFocus
          />
          <span className="flex items-center gap-1 text-[9px] text-slate-500 font-bold border border-white/10 px-1.5 py-0.5 rounded shrink-0">
            <span>ENTER</span>
            <CornerDownLeft size={8} />
          </span>
        </form>
      </div>
    </div>
  );
}
