"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Code, Star, Sparkles, Search, ChevronDown, ChevronUp, Github, Server, Cpu, Database, Eye } from "lucide-react";
import { projects, Project } from "@/data/portfolioData";

export default function Projects() {
  const [filter, setFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedCaseStudy, setExpandedCaseStudy] = useState<string | null>(null);

  // List of unique categories for filters
  const filterCategories = ["All", "AI", "Full Stack", "Backend", "Hackathon", "APIs"];

  // Filter and search logic
  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tech.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory =
      filter === "All" || project.categories.includes(filter);

    return matchesSearch && matchesCategory;
  });

  const toggleCaseStudy = (title: string) => {
    if (expandedCaseStudy === title) {
      setExpandedCaseStudy(null);
    } else {
      setExpandedCaseStudy(title);
    }
  };

  // Simple illustrations that match what each project actually does
  const flowBox = (label: string, color: string) => (
    <div className={`px-2 py-1 rounded border text-[9px] font-mono ${color}`}>{label}</div>
  );

  const renderProjectGraphic = (title: string) => {
    switch (title) {
      case "AgentForge AI":
        return (
          <div className="w-full h-36 relative bg-slate-950/70 rounded-xl overflow-hidden border border-white/5 flex items-center justify-center p-4">
            <div className="absolute inset-0 grid-bg opacity-10" />
            <div className="flex items-center gap-2 relative z-10 flex-wrap justify-center">
              {flowBox("PDF", "border-brand-cyan/40 bg-brand-cyan/10 text-brand-cyan")}
              <span className="text-slate-600 text-xs">→</span>
              {flowBox("Chunks", "border-brand-violet/40 bg-brand-violet/10 text-brand-violet")}
              <span className="text-slate-600 text-xs">→</span>
              {flowBox("Retrieve", "border-brand-emerald/40 bg-brand-emerald/10 text-brand-emerald")}
              <span className="text-slate-600 text-xs">→</span>
              {flowBox("LLM", "border-brand-cyan/40 bg-brand-cyan/10 text-brand-cyan")}
            </div>
            <div className="absolute bottom-2 left-2 text-[8px] font-mono text-slate-600 bg-slate-900 border border-white/5 px-1.5 rounded">
              rag-pipeline
            </div>
          </div>
        );
      case "Judgment Law AI":
        return (
          <div className="w-full h-36 relative bg-slate-950/70 rounded-xl overflow-hidden border border-white/5 flex items-center justify-center p-4">
            <div className="absolute inset-0 grid-bg opacity-10" />
            <div className="flex items-center gap-2 relative z-10 flex-wrap justify-center">
              {flowBox("Case text", "border-brand-cyan/40 bg-brand-cyan/10 text-brand-cyan")}
              <span className="text-slate-600 text-xs">→</span>
              {flowBox("ML pipeline", "border-brand-violet/40 bg-brand-violet/10 text-brand-violet")}
              <span className="text-slate-600 text-xs">→</span>
              {flowBox("Granted / Rejected", "border-brand-emerald/40 bg-brand-emerald/10 text-brand-emerald")}
            </div>
            <div className="absolute bottom-2 left-2 text-[8px] font-mono text-slate-600 bg-slate-900 border border-white/5 px-1.5 rounded">
              streamlit-app
            </div>
          </div>
        );
      case "Mental Vital Index (MVI)":
        return (
          <div className="w-full h-36 relative bg-slate-950/70 rounded-xl overflow-hidden border border-white/5 flex flex-col justify-center p-4">
            <div className="absolute inset-0 grid-bg opacity-10" />
            <div className="flex justify-between items-end gap-2 h-16 px-6 relative z-10">
              {[40, 75, 55, 90, 65, 80].map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: i * 0.05 }}
                    className={`w-full rounded-t ${
                      h > 75 ? "bg-brand-emerald" : h > 50 ? "bg-brand-cyan" : "bg-brand-violet"
                    }`}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center text-[8px] text-slate-500 font-mono px-4 mt-2 border-t border-white/5 pt-2">
              <span>Score visualization</span>
              <span className="text-brand-emerald font-bold">Live score</span>
            </div>
          </div>
        );
      case "UIDAI Hackathon Portal":
        return (
          <div className="w-full h-36 relative bg-slate-950/70 rounded-xl overflow-hidden border border-white/5 flex items-center justify-center p-4">
            <div className="absolute inset-0 grid-bg opacity-10" />
            <div className="flex flex-col items-center relative z-10 gap-2">
              <div className="w-12 h-12 rounded-2xl bg-brand-cyan/15 border border-brand-cyan/40 flex items-center justify-center text-brand-cyan">
                <Eye size={20} />
              </div>
              <div className="text-[9px] text-brand-emerald font-mono uppercase tracking-widest bg-brand-emerald/10 border border-brand-emerald/20 px-2 py-0.5 rounded-full">
                UIDAI Hackathon
              </div>
            </div>
          </div>
        );
      case "Scalable Task Management API":
        return (
          <div className="w-full h-36 relative bg-slate-950/70 rounded-xl overflow-hidden border border-white/5 flex flex-col justify-center p-4">
            <div className="absolute inset-0 grid-bg opacity-10" />
            <div className="bg-slate-900/90 rounded border border-white/10 p-2 font-mono text-[9px] text-slate-400 space-y-1 overflow-hidden h-28">
              <div className="text-brand-cyan">POST /api/auth/login</div>
              <div className="text-slate-500">auth: JWT + plan expiry check</div>
              <div className="text-brand-violet">rbac: super-admin | admin | user</div>
              <div className="text-brand-emerald">POST /api/webhooks/stripe — signature verified</div>
              <div className="text-slate-500">company activated, plan expiry set</div>
            </div>
          </div>
        );
      default:
        return (
          <div className="w-full h-36 relative bg-slate-950/70 rounded-xl overflow-hidden border border-white/5 flex items-center justify-center">
            <Code className="text-slate-600" size={32} />
          </div>
        );
    }
  };

  return (
    <section id="projects" className="py-20 scroll-mt-20">
      {/* Header section with search & filter widgets */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="flex flex-col gap-3">
          <span className="text-xs uppercase tracking-widest text-brand-cyan font-bold font-mono">
            Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center gap-2">
            Featured Projects
          </h2>
        </div>

        {/* Filter & Search wrapper */}
        <div className="flex flex-col sm:flex-row gap-4 items-center w-full md:w-auto">
          {/* Search Bar */}
          <div className="relative w-full sm:w-60">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search stack or title..."
              className="w-full bg-slate-950/60 text-slate-200 placeholder-slate-500 pl-10 pr-4 py-2 border border-white/5 rounded-full text-xs font-semibold focus:outline-none focus:border-brand-cyan/40"
            />
          </div>

          {/* Filter badges wrapper */}
          <div className="flex flex-wrap gap-1.5 bg-slate-950/60 p-1.5 rounded-3xl border border-white/5 overflow-x-auto w-full sm:w-auto">
            {filterCategories.map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`rounded-full px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider transition-all duration-300 shrink-0 ${
                  filter === type
                    ? "bg-gradient-to-r from-brand-cyan to-brand-violet text-white shadow-md shadow-brand-cyan/15"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <motion.div
        layout
        className="grid gap-8 md:grid-cols-2 lg:grid-cols-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.article
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              key={project.title}
              className={`group flex flex-col justify-between rounded-3xl p-6 border transition-all duration-300 relative overflow-hidden bg-slate-900/10 ${
                project.featured
                  ? "border-brand-cyan/20 lg:col-span-3 md:col-span-2 hover:border-brand-cyan/40 hover:shadow-[0_12px_40px_rgba(6,182,212,0.06)]"
                  : "border-white/5 lg:col-span-2 md:col-span-1 hover:border-brand-violet/20 hover:shadow-[0_12px_30px_rgba(139,92,246,0.04)]"
              }`}
            >
              <div>
                {/* Visual illustration slot */}
                <div className="mb-5">
                  {renderProjectGraphic(project.title)}
                </div>

                {/* Header indicators */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="rounded-xl border border-brand-cyan/25 bg-brand-cyan/10 p-2 text-brand-cyan group-hover:scale-105 transition-transform">
                      <Code size={16} />
                    </span>
                    {project.featured && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-brand-emerald/10 border border-brand-emerald/20 text-brand-emerald text-[9px] font-bold uppercase tracking-wider font-mono">
                        <Sparkles size={8} /> Featured
                      </span>
                    )}
                  </div>

                  {/* GitHub & Live Links */}
                  <div className="flex items-center gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-slate-800 bg-slate-950 hover:bg-slate-850 hover:text-white p-2 text-slate-400 transition-colors"
                      title="View GitHub Repository"
                      aria-label="GitHub Link"
                    >
                      <Github size={16} />
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg border border-brand-cyan/20 bg-brand-cyan/5 hover:bg-brand-cyan/15 hover:text-white p-2 text-brand-cyan transition-colors"
                        title="Open Live Demonstration"
                        aria-label="Live Demo Link"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Role badge */}
                <span className="text-[9px] uppercase font-bold tracking-widest text-slate-500 font-mono">
                  {project.role}
                </span>

                {/* Title */}
                <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-brand-cyan transition-colors mt-0.5 mb-2">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              {/* Bottom actions & tech badges */}
              <div className="space-y-4">
                {/* Tech chips */}
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 pt-4 border-t border-white/5 text-[11px] font-semibold text-brand-emerald font-mono">
                  {project.tech.map((t, index) => (
                    <span key={index} className="inline-block">
                      {t}
                      {index < project.tech.length - 1 && (
                        <span className="text-slate-700 ml-2 font-normal">•</span>
                      )}
                    </span>
                  ))}
                </div>

                {/* Case Study toggle button */}
                <button
                  onClick={() => toggleCaseStudy(project.title)}
                  className="w-full inline-flex items-center justify-between text-[11px] uppercase tracking-wider font-bold text-slate-400 hover:text-brand-cyan transition-colors border border-white/5 bg-slate-950/20 hover:bg-slate-950/60 p-2.5 rounded-xl cursor-pointer"
                >
                  <span>{expandedCaseStudy === project.title ? "Hide Case Study" : "Read Case Study"}</span>
                  {expandedCaseStudy === project.title ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
              </div>

              {/* Case Study Expandable Panel */}
              <AnimatePresence>
                {expandedCaseStudy === project.title && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="overflow-hidden w-full lg:col-span-full border-t border-white/10 mt-4 pt-4 text-xs sm:text-sm space-y-4"
                  >
                    <div className="grid gap-6 md:grid-cols-2">
                      <div className="space-y-3">
                        <div>
                          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 font-mono">Problem Statement</span>
                          <p className="text-slate-300 leading-relaxed mt-1">{project.caseStudy.problemStatement}</p>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 font-mono">Solution</span>
                          <p className="text-slate-300 leading-relaxed mt-1">{project.caseStudy.solution}</p>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div>
                          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 font-mono">Challenges & Bottlenecks</span>
                          <p className="text-slate-300 leading-relaxed mt-1">{project.caseStudy.challenges}</p>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 font-mono">Future Roadmap</span>
                          <p className="text-slate-300 leading-relaxed mt-1">{project.caseStudy.futureImprovements}</p>
                        </div>
                      </div>
                    </div>

                    {/* Architecture diagram code editor widget */}
                    <div className="space-y-1.5 mt-4">
                      <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 font-mono">System Architecture</span>
                      <div className="bg-slate-950 rounded-xl border border-white/5 p-3 sm:p-4 overflow-x-auto font-mono text-[10px] sm:text-xs text-brand-cyan leading-relaxed">
                        <pre className="text-left">{project.caseStudy.architecture}</pre>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
