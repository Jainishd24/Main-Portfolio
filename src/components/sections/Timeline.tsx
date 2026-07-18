"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Briefcase, GraduationCap, FolderCode, Award, ShieldCheck, Sparkles } from "lucide-react";
import { timelineEvents, TimelineEvent } from "@/data/portfolioData";

export default function Timeline() {
  const [activeTab, setActiveTab] = useState<string>("All");

  const tabs = ["All", "Experience", "Projects", "Education", "Certifications"];

  // Mapping timeline categories to tabs
  const filterEvents = (event: TimelineEvent) => {
    if (activeTab === "All") return true;
    if (activeTab === "Experience" && event.category === "experience") return true;
    if (activeTab === "Projects" && event.category === "project") return true;
    if (activeTab === "Education" && event.category === "education") return true;
    if (activeTab === "Certifications" && (event.category === "certification" || event.category === "hackathon")) return true;
    return false;
  };

  const filteredEvents = timelineEvents.filter(filterEvents);

  const getIcon = (category: string) => {
    switch (category) {
      case "experience":
        return <Briefcase size={14} className="text-brand-cyan" />;
      case "education":
        return <GraduationCap size={14} className="text-brand-violet" />;
      case "project":
        return <FolderCode size={14} className="text-brand-emerald" />;
      case "hackathon":
        return <Award size={14} className="text-yellow-500" />;
      case "certification":
        return <ShieldCheck size={14} className="text-brand-cyan" />;
      default:
        return <Calendar size={14} className="text-slate-400" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "experience": return "border-brand-cyan/30 text-brand-cyan bg-brand-cyan/5";
      case "education": return "border-brand-violet/30 text-brand-violet bg-brand-violet/5";
      case "project": return "border-brand-emerald/30 text-brand-emerald bg-brand-emerald/5";
      case "hackathon": return "border-yellow-500/30 text-yellow-500 bg-yellow-500/5";
      case "certification": return "border-brand-cyan/30 text-brand-cyan bg-brand-cyan/5";
      default: return "border-slate-800 text-slate-400 bg-slate-900";
    }
  };

  return (
    <section id="timeline" className="py-20 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="flex flex-col gap-3">
          <span className="text-xs uppercase tracking-widest text-brand-cyan font-bold font-mono">
            Roadmap
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center gap-2">
            Career Timeline <Sparkles size={20} className="text-brand-cyan animate-pulse" />
          </h2>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap gap-1.5 bg-slate-950/60 p-1.5 rounded-3xl border border-white/5 w-fit">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-full px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider transition-all duration-300 ${
                activeTab === tab
                  ? "bg-gradient-to-r from-brand-cyan to-brand-violet text-white shadow-md"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Vertical Interactive Timeline */}
      <div className="relative max-w-2xl mx-auto pl-8 sm:pl-12 border-l border-slate-800/80">
        <AnimatePresence mode="popLayout">
          {filteredEvents.length > 0 ? (
            filteredEvents.map((event, idx) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="relative mb-12 last:mb-0 group"
              >
                {/* Year tag indicator floating on left axis */}
                <div className="absolute -left-[54px] sm:-left-[74px] top-1 text-xs font-bold font-mono text-slate-500 bg-bg-dark border border-slate-800 rounded px-1.5 py-0.5 select-none w-10 text-center shadow-sm">
                  {event.year}
                </div>

                {/* Inner timeline dot */}
                <div className={`absolute -left-[39px] sm:-left-[51px] top-1 w-6 h-6 rounded-full bg-[#030712] border-2 flex items-center justify-center shadow-md z-10 transition-transform duration-200 group-hover:scale-110 ${
                  event.category === "experience" ? "border-brand-cyan" :
                  event.category === "education" ? "border-brand-violet" :
                  event.category === "project" ? "border-brand-emerald" :
                  "border-yellow-500"
                }`}>
                  {getIcon(event.category)}
                </div>

                {/* Timeline description Card */}
                <div className="glass-card rounded-2xl p-5 border border-white/5 bg-slate-900/10 hover:border-brand-cyan/20 hover:bg-slate-950/20">
                  <div className="flex flex-wrap gap-2 items-center justify-between">
                    <span className={`px-2 py-0.5 text-[8px] uppercase tracking-wider font-extrabold rounded border ${getCategoryColor(event.category)} font-mono`}>
                      {event.category}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white tracking-tight mt-2.5">
                    {event.title}
                  </h3>
                  <p className="text-xs font-bold text-brand-cyan font-mono mt-0.5">
                    {event.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-12 text-xs text-slate-500 font-mono">
              No milestones found for &quot;{activeTab}&quot;
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
