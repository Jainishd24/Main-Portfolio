"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onComplete?: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  const logs = [
    "Initializing DevpuraOS v2.0...",
    "Establishing secure network socket...",
    "Syncing MongoDB schemas & JWT validation modules...",
    "Launching LangGraph Multi-Agent cluster...",
    "Deploying client environment on Vercel...",
    "Compilation successful. UI ready.",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsVisible(false);
            if (onComplete) onComplete();
          }, 500);
          return 100;
        }
        const increment = Math.floor(Math.random() * 12) + 6;
        return Math.min(prev + increment, 100);
      });
    }, 100);

    return () => clearInterval(timer);
  }, [onComplete]);

  useEffect(() => {
    if (progress > 15 && logIndex === 0) setLogIndex(1);
    if (progress > 35 && logIndex === 1) setLogIndex(2);
    if (progress > 55 && logIndex === 2) setLogIndex(3);
    if (progress > 75 && logIndex === 3) setLogIndex(4);
    if (progress >= 95 && logIndex === 4) setLogIndex(5);
  }, [progress, logIndex]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#030712] font-mono p-6 select-none"
        >
          <div className="max-w-md w-full flex flex-col gap-6 text-left">
            {/* Terminal Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="text-[10px] sm:text-xs text-slate-500 font-mono">guest@jainish.dev: ~</span>
            </div>

            {/* Terminal Logs */}
            <div className="min-h-[140px] flex flex-col justify-end gap-2 text-[11px] sm:text-xs text-slate-400 font-mono">
              {logs.slice(0, logIndex + 1).map((log, index) => (
                <div key={index} className="flex gap-2 items-start leading-relaxed">
                  <span className="text-brand-cyan select-none">❯</span>
                  <span className={index === logIndex ? "text-white" : "text-slate-500"}>
                    {log}
                  </span>
                </div>
              ))}
            </div>

            {/* Progress Container */}
            <div className="space-y-2 mt-4">
              <div className="flex justify-between items-center text-[10px] sm:text-xs text-slate-500 font-mono">
                <span>SYSTEM BUILD STATUS</span>
                <span className="text-brand-cyan font-bold">{progress}%</span>
              </div>
              <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden border border-white/5">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                  className="h-full bg-gradient-to-r from-brand-cyan via-brand-violet to-brand-emerald"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
