"use client";

import { motion } from "framer-motion";
import { GitPullRequest, GitCommit, GitBranch, ArrowUpRight, Activity } from "lucide-react";
import { profile } from "@/data/portfolioData";

export default function GithubActivity() {
  // Generate simulated contribution data for the past 16 weeks (approx 112 days)
  // 0: no contribution, 1: low, 2: medium, 3: high, 4: very high
  const generateContributions = () => {
    const seed = [
      0, 1, 0, 2, 3, 1, 0,
      1, 2, 0, 1, 0, 0, 2,
      3, 4, 2, 1, 0, 1, 3,
      0, 1, 2, 0, 2, 1, 0,
      1, 0, 3, 2, 4, 1, 2,
      2, 1, 0, 1, 0, 2, 3,
      0, 2, 1, 3, 2, 1, 0,
      1, 3, 0, 1, 0, 2, 4,
      3, 2, 1, 0, 1, 3, 2,
      0, 1, 2, 1, 0, 1, 0,
      2, 3, 4, 1, 0, 2, 3,
      1, 0, 2, 1, 0, 1, 2,
      3, 1, 0, 3, 2, 1, 0,
      2, 4, 1, 0, 2, 1, 3,
      1, 0, 2, 3, 0, 1, 2,
      3, 2, 1, 0, 2, 4, 1
    ];
    return seed;
  };

  const contributions = generateContributions();
  const weeks = 16;
  const daysOfWeek = ["Mon", "", "Wed", "", "Fri", ""];

  // Color mapping for shades of green (GitHub contributions style)
  const colors = [
    "bg-slate-800/60 border-slate-900", // 0
    "bg-emerald-950 border-emerald-900/40 hover:bg-emerald-900", // 1
    "bg-emerald-800 border-emerald-700/40 hover:bg-emerald-700", // 2
    "bg-emerald-600 border-emerald-500/40 hover:bg-emerald-500", // 3
    "bg-emerald-400 border-emerald-300/40 hover:bg-emerald-300", // 4
  ];

  const stats = [
    { icon: <GitCommit className="text-brand-cyan" size={18} />, count: "640+", label: "Commits" },
    { icon: <GitPullRequest className="text-brand-emerald" size={18} />, count: "35+", label: "Pull Requests" },
    { icon: <GitBranch className="text-brand-violet" size={18} />, count: "27", label: "Repositories" },
  ];

  return (
    <section className="py-20">
      <div className="flex flex-col gap-3 mb-10">
        <span className="text-xs uppercase tracking-widest text-brand-cyan font-bold font-mono">
          Consistency
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center gap-2">
          GitHub Contribution & Metrics <Activity size={20} className="text-brand-cyan" />
        </h2>
      </div>

      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/5 bg-slate-900/10 hover:border-white/10">
        <div className="grid gap-8 lg:grid-cols-3 items-center">
          
          {/* Text Metrics & Profile link */}
          <div className="flex flex-col justify-between h-full lg:col-span-1">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest font-mono">
                  Live Analytics
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Active Code Contributions
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                Showing contribution activity. Continuously building backend routes, database structures, and dynamic UI panels.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-6">
              {stats.map((stat, idx) => (
                <div key={idx} className="bg-slate-900/50 border border-white/5 rounded-xl p-3 text-center">
                  <div className="flex justify-center mb-1.5">{stat.icon}</div>
                  <div className="text-sm sm:text-base font-bold text-white">{stat.count}</div>
                  <div className="text-[9px] uppercase tracking-wider text-slate-500 font-mono mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-brand-cyan hover:text-white transition-colors mt-auto border border-brand-cyan/20 hover:border-brand-cyan/50 hover:bg-brand-cyan/5 py-2.5 rounded-xl"
            >
              Visit GitHub Profile
              <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Simulated Contribution Grid */}
          <div className="lg:col-span-2 bg-slate-950/40 border border-white/5 rounded-2xl p-6 overflow-x-auto">
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs font-bold text-slate-500 font-mono uppercase tracking-wider">
                Contribution Heatmap (Last 4 Months)
              </span>
              <div className="flex items-center gap-1 text-[10px] text-slate-500 font-mono">
                <span>Less</span>
                <span className="h-2.5 w-2.5 rounded bg-slate-800" />
                <span className="h-2.5 w-2.5 rounded bg-emerald-950" />
                <span className="h-2.5 w-2.5 rounded bg-emerald-800" />
                <span className="h-2.5 w-2.5 rounded bg-emerald-600" />
                <span className="h-2.5 w-2.5 rounded bg-emerald-400" />
                <span>More</span>
              </div>
            </div>

            <div className="flex gap-2 min-w-[340px]">
              {/* Day Labels */}
              <div className="flex flex-col justify-between text-[9px] text-slate-600 font-mono py-1.5 pr-1">
                {daysOfWeek.map((day, idx) => (
                  <span key={idx} className="h-2.5 leading-none">{day}</span>
                ))}
              </div>

              {/* Grid Squares */}
              <div className="grid grid-flow-col grid-rows-7 gap-1.5 flex-1">
                {contributions.map((val, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.003 }}
                    className={`h-3 w-3 rounded-[3px] border ${colors[val]} transition-colors duration-200 cursor-pointer`}
                    title={`${val > 0 ? val * 2 + 1 : 0} contributions`}
                  />
                ))}
              </div>
            </div>

            <div className="flex justify-between text-[9px] text-slate-600 font-mono mt-3 pl-6">
              <span>April</span>
              <span>May</span>
              <span>June</span>
              <span>July</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
