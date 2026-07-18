"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, CheckCircle, Sparkles } from "lucide-react";
import { experience } from "@/data/portfolioData";

export default function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  // Helper to bold metrics in text to highlight achievements instantly
  const formatHighlight = (text: string) => {
    // Regex matches percentages, numbers with +, times, scores
    const metricRegex = /(\d+%\s*reduction|\d+%\s*reduction|25%|12\+|30%|75\s*to\s*92|5\+)/gi;
    const parts = text.split(metricRegex);
    return parts.map((part, index) => {
      if (part.match(metricRegex)) {
        return (
          <strong key={index} className="text-brand-cyan font-bold font-mono">
            {part}
          </strong>
        );
      }
      return part;
    });
  };

  return (
    <section id="experience" className="py-20 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col gap-3 mb-16">
        <span className="text-xs uppercase tracking-widest text-brand-cyan font-bold font-mono">
          Career
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center gap-2.5">
          Professional Experience
        </h2>
      </div>

      {/* Rebuilt Premium Timeline */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="relative border-l-2 border-slate-800/80 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-16"
      >
        {experience.map((job, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            className="relative"
          >
            {/* Pulsing timeline outer node dot */}
            <span className="absolute -left-[35px] sm:-left-[51px] top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#030712] border-2 border-brand-cyan shadow-[0_0_12px_rgba(6,182,212,0.4)] text-brand-cyan z-10 hover:scale-110 transition-transform">
              <Briefcase size={12} />
            </span>

            {/* Glowing background line cover */}
            <div className="absolute -left-[32px] sm:-left-[48px] top-1.5 h-full w-[2px] bg-gradient-to-b from-brand-cyan to-transparent z-0 opacity-20" />

            {/* Experience Card */}
            <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/5 bg-slate-900/10 hover:border-brand-cyan/20 hover:shadow-[0_10px_35px_rgba(6,182,212,0.03)]">
              
              {/* Top header of card */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-white/5 pb-4">
                <div>
                  <h3 className="text-xl font-extrabold text-white tracking-tight sm:text-2xl">
                    {job.role}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-base font-bold text-brand-violet font-mono">
                      {job.company}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan text-[9px] font-bold uppercase tracking-wider font-mono">
                      <Sparkles size={8} /> Intern
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500 font-mono">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={14} className="text-slate-600" />
                    {job.period}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin size={14} className="text-slate-600" />
                    {job.location}
                  </span>
                </div>
              </div>

              {/* Achievements Highlight bullets list */}
              <ul className="space-y-4 mb-6">
                {job.highlights.map((highlight, hIdx) => (
                  <li key={hIdx} className="flex gap-3 text-sm sm:text-base text-slate-300 leading-relaxed items-start">
                    <CheckCircle size={16} className="text-brand-emerald shrink-0 mt-1" />
                    <span>{formatHighlight(highlight)}</span>
                  </li>
                ))}
              </ul>

              {/* Tech tools badges list used in internship */}
              <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-white/5">
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 font-mono mr-2">
                  Stack:
                </span>
                {job.tech.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="rounded-lg bg-slate-950 border border-white/5 hover:border-brand-cyan/20 hover:text-white px-2.5 py-1 text-xs font-semibold text-slate-400 font-mono transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>

            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
