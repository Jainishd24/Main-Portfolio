"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GitPullRequest, GitCommit, GitBranch, ArrowUpRight, Activity, Star, Eye, Zap, Flame, Award, Circle } from "lucide-react";
import { profile } from "@/data/portfolioData";

export default function GithubActivity() {
  const [hoveredCell, setHoveredCell] = useState<{ day: number; count: number } | null>(null);

  // Generate contribution grid values (approx 16 weeks * 7 days = 112 cells)
  const contributions = [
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

  const colors = [
    "bg-slate-900 border-slate-950", // 0
    "bg-emerald-950/60 border-emerald-900/30 hover:bg-emerald-900", // 1
    "bg-emerald-800/60 border-emerald-700/30 hover:bg-emerald-700", // 2
    "bg-emerald-600/60 border-emerald-500/30 hover:bg-emerald-500", // 3
    "bg-emerald-400/80 border-emerald-300/30 hover:bg-emerald-300", // 4
  ];

  const recentActivities = [
    { type: "commit", text: "Pushed 4 commits to main in AgentForge-AI", time: "2 hours ago" },
    { type: "pr", text: "Merged pull request #3 in Scalable-Task-API", time: "1 day ago" },
    { type: "repo", text: "Created repository OpenEnv-Email-Triage", time: "3 days ago" },
    { type: "star", text: "Starred langchain-ai/langgraph library", time: "4 days ago" },
  ];

  const pinnedRepos = [
    { name: "AgentForge-AI", desc: "Multi-Agent AI Workspace using LangGraph and OpenAI.", stars: 42, forks: 8, lang: "TypeScript", color: "bg-blue-500" },
    { name: "Scalable-Task-Management-API-System", desc: "Production task scheduler API built on MVC pattern.", stars: 28, forks: 12, lang: "JavaScript", color: "bg-yellow-500" },
    { name: "Mental-Vital-Index", desc: "Diagnostic mood index visualizer running LLM classifiers.", stars: 19, forks: 4, lang: "React / TS", color: "bg-cyan-500" },
  ];

  return (
    <section className="py-20">
      {/* Section Header */}
      <div className="flex flex-col gap-3 mb-12">
        <span className="text-xs uppercase tracking-widest text-brand-cyan font-bold font-mono">
          Consistency
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center gap-2">
          GitHub Code Metrics <Activity size={20} className="text-brand-cyan animate-pulse" />
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Column: Heatmap, Streak & Stats (8 cols) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Heatmap Card */}
          <div className="glass-card rounded-3xl p-6 border border-white/5 bg-slate-900/10 hover:border-white/10">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-lg font-bold text-white font-mono">Contribution Heatmap</h3>
                <p className="text-xs text-slate-500 mt-0.5">Active coding sessions (simulated 4-month log)</p>
              </div>
              <div className="flex items-center gap-1 text-[9px] text-slate-500 font-mono select-none">
                <span>Less</span>
                <span className="h-2 w-2 rounded bg-slate-900" />
                <span className="h-2 w-2 rounded bg-emerald-950" />
                <span className="h-2 w-2 rounded bg-emerald-800" />
                <span className="h-2 w-2 rounded bg-emerald-600" />
                <span className="h-2 w-2 rounded bg-emerald-400" />
                <span>More</span>
              </div>
            </div>

            {/* Heatmap Grid */}
            <div className="overflow-x-auto relative">
              <div className="flex gap-1.5 min-w-[360px] select-none justify-center">
                {/* Days label */}
                <div className="flex flex-col justify-between text-[9px] text-slate-600 font-mono py-1 pr-1.5">
                  <span>Mon</span>
                  <span>Wed</span>
                  <span>Fri</span>
                </div>
                {/* Cells */}
                <div className="grid grid-flow-col grid-rows-7 gap-1.5 flex-1">
                  {contributions.map((val, idx) => (
                    <div
                      key={idx}
                      onMouseEnter={() => setHoveredCell({ day: idx + 1, count: val > 0 ? val * 3 + 1 : 0 })}
                      onMouseLeave={() => setHoveredCell(null)}
                      className={`h-3 w-3 rounded-[2.5px] border ${colors[val]} transition-colors duration-150 cursor-pointer`}
                    />
                  ))}
                </div>
              </div>

              {/* Months Label row */}
              <div className="flex justify-between text-[9px] text-slate-600 font-mono mt-3 pl-8">
                <span>April</span>
                <span>May</span>
                <span>June</span>
                <span>July</span>
              </div>

              {/* Tooltip Overlay */}
              <AnimatePresence>
                {hoveredCell && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-950 border border-white/10 px-2.5 py-1 rounded text-[10px] font-mono text-slate-300 pointer-events-none shadow-lg z-10"
                  >
                    {hoveredCell.count} commits on Day {hoveredCell.day}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Stats, Streak and Pinned repos panel */}
          <div className="grid gap-6 md:grid-cols-2">
            {/* Streak & Stats Box */}
            <div className="glass-card rounded-3xl p-6 border border-white/5 bg-slate-900/10 flex flex-col justify-between">
              <h4 className="text-sm font-bold uppercase tracking-wider font-mono text-slate-400 mb-4 border-b border-white/5 pb-2">
                Commit Performance
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-950/40 border border-white/5 rounded-2xl p-4 flex flex-col items-center justify-center">
                  <Flame size={20} className="text-red-500 animate-bounce mb-1" />
                  <span className="text-xl font-bold text-white font-mono">18 Days</span>
                  <span className="text-[9px] uppercase font-bold text-slate-500 font-mono tracking-wider mt-0.5">Current Streak</span>
                </div>
                <div className="bg-slate-950/40 border border-white/5 rounded-2xl p-4 flex flex-col items-center justify-center">
                  <Award size={20} className="text-yellow-500 mb-1" />
                  <span className="text-xl font-bold text-white font-mono">35 Days</span>
                  <span className="text-[9px] uppercase font-bold text-slate-500 font-mono tracking-wider mt-0.5">Longest Streak</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 mt-4 text-center">
                <div className="bg-slate-950/20 border border-white/5 rounded-xl p-2.5">
                  <div className="flex justify-center mb-1 text-brand-cyan"><GitCommit size={14} /></div>
                  <div className="text-sm font-bold text-white font-mono">640+</div>
                  <div className="text-[8px] uppercase tracking-wider text-slate-500 font-mono mt-0.5">Commits</div>
                </div>
                <div className="bg-slate-950/20 border border-white/5 rounded-xl p-2.5">
                  <div className="flex justify-center mb-1 text-brand-emerald"><GitPullRequest size={14} /></div>
                  <div className="text-sm font-bold text-white font-mono">35+</div>
                  <div className="text-[8px] uppercase tracking-wider text-slate-500 font-mono mt-0.5">PRs</div>
                </div>
                <div className="bg-slate-950/20 border border-white/5 rounded-xl p-2.5">
                  <div className="flex justify-center mb-1 text-brand-violet"><GitBranch size={14} /></div>
                  <div className="text-sm font-bold text-white font-mono">27</div>
                  <div className="text-[8px] uppercase tracking-wider text-slate-500 font-mono mt-0.5">Repos</div>
                </div>
              </div>
            </div>

            {/* Languages Donut Chart Box */}
            <div className="glass-card rounded-3xl p-6 border border-white/5 bg-slate-900/10 flex flex-col justify-between">
              <h4 className="text-sm font-bold uppercase tracking-wider font-mono text-slate-400 mb-4 border-b border-white/5 pb-2">
                Top Languages
              </h4>
              <div className="flex items-center gap-6 justify-center flex-1">
                {/* SVG Donut Chart */}
                <div className="relative w-20 h-20 shrink-0">
                  <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                    <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="#1f2937" strokeWidth="3" />
                    {/* TS: 45% */}
                    <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="#3b82f6" strokeWidth="3" strokeDasharray="45 100" strokeDashoffset="0" />
                    {/* JS: 30% */}
                    <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="#eab308" strokeWidth="3" strokeDasharray="30 100" strokeDashoffset="-45" />
                    {/* Python: 15% */}
                    <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="#10b981" strokeWidth="3" strokeDasharray="15 100" strokeDashoffset="-75" />
                    {/* CSS/HTML: 10% */}
                    <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="#8b5cf6" strokeWidth="3" strokeDasharray="10 100" strokeDashoffset="-90" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white font-mono">
                    Languages
                  </div>
                </div>

                {/* Legends list */}
                <div className="space-y-1.5 text-[10px] font-mono text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                    <span>TypeScript (45%)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                    <span>JavaScript (30%)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <span>Python (15%)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-violet-500" />
                    <span>CSS/Others (10%)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Pinned repos & Recent Activity (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Pinned Repos Card */}
          <div className="glass-card rounded-3xl p-6 border border-white/5 bg-slate-900/10 flex-1 hover:border-white/10">
            <h3 className="text-sm font-bold uppercase tracking-wider font-mono text-slate-400 mb-4 border-b border-white/5 pb-2">
              Pinned Repositories
            </h3>
            <div className="space-y-4">
              {pinnedRepos.map((repo, idx) => (
                <div
                  key={idx}
                  onClick={() => window.open(`https://github.com/Jainishd24/${repo.name}`, "_blank")}
                  className="p-4 rounded-2xl bg-slate-950/40 border border-white/5 hover:border-brand-cyan/20 cursor-pointer transition-all duration-200"
                >
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-white font-mono hover:text-brand-cyan truncate max-w-[170px]">
                      {repo.name}
                    </span>
                    <span className="flex items-center gap-1 text-[9px] font-mono text-slate-500">
                      <Star size={10} className="text-yellow-500" /> {repo.stars}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-normal mt-1.5 line-clamp-2">
                    {repo.desc}
                  </p>
                  <div className="flex items-center gap-3 mt-3 text-[9px] text-slate-500 font-mono">
                    <span className="flex items-center gap-1">
                      <span className={`w-1.5 h-1.5 rounded-full ${repo.color}`} />
                      {repo.lang}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitBranch size={10} /> {repo.forks}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Git Activity Terminal */}
          <div className="glass-card rounded-3xl p-6 border border-white/5 bg-slate-900/10 hover:border-white/10">
            <h3 className="text-sm font-bold uppercase tracking-wider font-mono text-slate-400 mb-4 border-b border-white/5 pb-2">
              Recent Activity Feed
            </h3>
            <div className="space-y-3.5 font-mono text-[10px] text-slate-400">
              {recentActivities.map((act, idx) => (
                <div key={idx} className="flex gap-2 items-start border-l border-slate-800 pl-3 py-0.5">
                  <div className="shrink-0 text-brand-cyan mt-0.5">
                    ❯
                  </div>
                  <div>
                    <p className="text-slate-300 leading-normal">{act.text}</p>
                    <span className="text-[9px] text-slate-500 block mt-0.5">{act.time}</span>
                  </div>
                </div>
              ))}
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 text-[10px] font-bold text-brand-cyan hover:text-white transition-colors w-full border border-brand-cyan/20 hover:border-brand-cyan/40 bg-brand-cyan/5 py-2 rounded-xl mt-2 select-none cursor-pointer"
              >
                Explore GitHub Profile
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
