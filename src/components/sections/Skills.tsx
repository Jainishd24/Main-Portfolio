"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/portfolioData";
import { Sparkles, Terminal, Code, Cpu, ShieldCheck } from "lucide-react";

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const categoryVariants = {
    hidden: { opacity: 0, scale: 0.96, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  };

  // Icon mapping for categories
  const categoryIcons: { [key: string]: React.ReactNode } = {
    "Frontend": <Code size={18} className="text-brand-cyan" />,
    "Backend": <Terminal size={18} className="text-brand-violet" />,
    "Artificial Intelligence": <Cpu size={18} className="text-brand-emerald" />,
    "Developer Tools": <ShieldCheck size={18} className="text-yellow-500" />,
  };

  // Border colors matching categories
  const hoverBorders: { [key: string]: string } = {
    "Frontend": "hover:border-brand-cyan/30 hover:shadow-[0_0_25px_rgba(6,182,212,0.06)]",
    "Backend": "hover:border-brand-violet/30 hover:shadow-[0_0_25px_rgba(139,92,246,0.06)]",
    "Artificial Intelligence": "hover:border-brand-emerald/30 hover:shadow-[0_0_25px_rgba(16,185,129,0.06)]",
    "Developer Tools": "hover:border-yellow-500/30 hover:shadow-[0_0_25px_rgba(234,179,8,0.06)]",
  };

  const textAccents: { [key: string]: string } = {
    "Frontend": "text-brand-cyan",
    "Backend": "text-brand-violet",
    "Artificial Intelligence": "text-brand-emerald",
    "Developer Tools": "text-yellow-500",
  };

  return (
    <section id="skills" className="py-20 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col gap-3 mb-12">
        <span className="text-xs uppercase tracking-widest text-brand-cyan font-bold font-mono">
          Stack
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center gap-2">
          Technical Capabilities <Sparkles size={20} className="text-brand-cyan animate-pulse" />
        </h2>
      </div>

      {/* Grid of Categories */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-2"
      >
        {skills.map((cat, index) => (
          <motion.div
            key={index}
            variants={categoryVariants}
            className={`glass-card rounded-2xl p-6 sm:p-8 border border-white/5 bg-slate-900/10 flex flex-col justify-between transition-all duration-300 ${hoverBorders[cat.category] || "hover:border-brand-cyan/20"}`}
          >
            <div>
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-4">
                <div className="rounded-xl bg-slate-950 border border-white/5 p-2.5 shadow-sm">
                  {categoryIcons[cat.category] || <Code size={18} />}
                </div>
                <h3 className={`text-base font-bold uppercase tracking-wider font-mono ${textAccents[cat.category] || "text-brand-cyan"}`}>
                  {cat.category}
                </h3>
              </div>

              {/* Badges Grid */}
              <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
                {cat.items.map((skill, sIdx) => (
                  <motion.div
                    key={sIdx}
                    whileHover={{ scale: 1.02 }}
                    className="group cursor-default rounded-xl border border-slate-800 bg-slate-900/40 hover:bg-slate-950 hover:border-slate-700 p-3 flex flex-col justify-between transition-all duration-200"
                  >
                    <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-300 group-hover:text-white font-mono">
                      <span>{skill.name}</span>
                      <span className="text-[10px] text-slate-500 font-bold">{skill.level}%</span>
                    </div>
                    {/* Glowing Progress bar */}
                    <div className="h-1 w-full bg-slate-800 rounded-full mt-2.5 overflow-hidden border border-white/5">
                      <motion.div
                        initial={{ width: "0%" }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: sIdx * 0.05 }}
                        className={`h-full rounded-full ${
                          cat.category === "Frontend" ? "bg-brand-cyan" :
                          cat.category === "Backend" ? "bg-brand-violet" :
                          cat.category === "Artificial Intelligence" ? "bg-brand-emerald" :
                          "bg-yellow-500"
                        }`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
