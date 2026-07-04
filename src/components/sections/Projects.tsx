"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Code, Star, Sparkles } from "lucide-react";
import { projects } from "@/data/portfolioData";

export default function Projects() {
  const [filter, setFilter] = useState<"all" | "fullstack" | "backend" | "frontend">("all");

  const filteredProjects = projects.filter((project) => {
    if (filter === "all") return true;
    if (filter === "fullstack") {
      return project.tech.some(t => ["React.js", "Node.js", "Express.js", "MongoDB"].includes(t)) && 
             project.tech.some(t => ["Node.js", "Express.js"].includes(t)) && 
             project.tech.some(t => ["React.js", "HTML5"].includes(t));
    }
    if (filter === "backend") {
      return project.tech.some(t => ["Node.js", "Express.js", "MongoDB", "Mongoose"].includes(t)) && !project.tech.includes("React.js") && !project.tech.includes("HTML5");
    }
    if (filter === "frontend") {
      return project.tech.some(t => ["React.js", "HTML5", "TypeScript", "Tailwind CSS", "Bootstrap"].includes(t)) && !project.tech.includes("Node.js");
    }
    return true;
  });

  // Custom categorizations (as fallbacks or precise logic)
  const categoryMap: { [key: string]: "fullstack" | "backend" | "frontend" } = {
    "Scalable Task Management API": "backend",
    "Mental Vital Index (MVI)": "fullstack",
    "Tasky Application": "frontend",
    "Book Record Management System": "backend", // Node, Express, DB
    "Assignment & Review Dashboard": "frontend",
    "UIDAI Hackathon Portal": "fullstack",
    "Zomato Landing Clone": "frontend",
  };

  const getFilteredList = () => {
    if (filter === "all") return projects;
    return projects.filter(p => categoryMap[p.title] === filter);
  };

  const currentProjects = getFilteredList();

  return (
    <section id="projects" className="py-20 scroll-mt-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="flex flex-col gap-3">
          <span className="text-xs uppercase tracking-widest text-brand-cyan font-bold font-mono">
            Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center gap-2">
            Featured Projects
          </h2>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 bg-slate-900/60 p-1.5 rounded-full border border-white/5 w-fit">
          {(["all", "fullstack", "backend", "frontend"] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                filter === type
                  ? "bg-gradient-to-r from-brand-cyan to-brand-emerald text-gray-950 shadow-md shadow-brand-cyan/15"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {type === "all" ? "Show All" : type}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <motion.div
        layout
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {currentProjects.map((project) => (
            <motion.article
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              key={project.title}
              className={`group flex flex-col justify-between rounded-3xl p-6 border transition-all duration-300 relative overflow-hidden ${
                project.featured
                  ? "border-brand-cyan/20 bg-slate-950/40 hover:border-brand-cyan/40 hover:shadow-[0_0_30px_rgba(6,182,212,0.08)] md:col-span-2 lg:col-span-2"
                  : "border-white/5 bg-slate-900/10 hover:border-white/15 hover:shadow-[0_0_20px_rgba(255,255,255,0.02)]"
              }`}
            >
              <div>
                {/* Header indicators */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <span className="rounded-xl border border-brand-cyan/20 bg-brand-cyan/10 p-2.5 text-brand-cyan group-hover:scale-110 transition-transform">
                      <Code size={18} />
                    </span>
                    {project.featured && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-brand-emerald/10 border border-brand-emerald/20 text-brand-emerald text-[10px] font-bold uppercase tracking-wider">
                        <Sparkles size={10} /> Featured
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl border border-slate-800 bg-slate-900 hover:bg-slate-800 hover:text-white p-2.5 text-slate-400 transition-colors"
                      title="View GitHub Repository"
                      aria-label="GitHub Link"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl border border-brand-cyan/20 bg-brand-cyan/5 hover:bg-brand-cyan/15 hover:text-white p-2.5 text-brand-cyan transition-colors"
                        title="Open Live Demonstration"
                        aria-label="Live Demo Link"
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Title and Role */}
                <div className="mb-3">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 font-mono">
                    {project.role}
                  </span>
                  <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-brand-cyan transition-colors mt-0.5">
                    {project.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              {/* Footer Tech badglet */}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 pt-4 border-t border-white/5">
                {project.tech.map((t, index) => (
                  <span
                    key={index}
                    className="text-xs font-semibold text-brand-emerald font-mono"
                  >
                    {t}
                    {index < project.tech.length - 1 && (
                      <span className="text-slate-700 ml-2 font-normal">•</span>
                    )}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
