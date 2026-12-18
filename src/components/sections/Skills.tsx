"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/portfolioData";
import { Sparkles, Terminal, Code, Cpu, ShieldCheck, Database, FileCode } from "lucide-react";

const categoryStyles: Record<
  string,
  { icon: React.ReactNode; text: string; hover: string }
> = {
  Languages: {
    icon: <FileCode size={18} className="text-brand-cyan" />,
    text: "text-brand-cyan",
    hover: "hover:border-brand-cyan/30 hover:shadow-[0_0_25px_rgba(6,182,212,0.06)]",
  },
  Frontend: {
    icon: <Code size={18} className="text-brand-cyan" />,
    text: "text-brand-cyan",
    hover: "hover:border-brand-cyan/30 hover:shadow-[0_0_25px_rgba(6,182,212,0.06)]",
  },
  Backend: {
    icon: <Terminal size={18} className="text-brand-violet" />,
    text: "text-brand-violet",
    hover: "hover:border-brand-violet/30 hover:shadow-[0_0_25px_rgba(139,92,246,0.06)]",
  },
  Databases: {
    icon: <Database size={18} className="text-brand-violet" />,
    text: "text-brand-violet",
    hover: "hover:border-brand-violet/30 hover:shadow-[0_0_25px_rgba(139,92,246,0.06)]",
  },
  "Artificial Intelligence": {
    icon: <Cpu size={18} className="text-brand-emerald" />,
    text: "text-brand-emerald",
    hover: "hover:border-brand-emerald/30 hover:shadow-[0_0_25px_rgba(16,185,129,0.06)]",
  },
  "Developer Tools": {
    icon: <ShieldCheck size={18} className="text-yellow-500" />,
    text: "text-yellow-500",
    hover: "hover:border-yellow-500/30 hover:shadow-[0_0_25px_rgba(234,179,8,0.06)]",
  },
};

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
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

  return (
    <section id="skills" className="py-20 scroll-mt-20">
      <div className="flex flex-col gap-3 mb-12">
        <span className="text-xs uppercase tracking-widest text-brand-cyan font-bold font-mono">
          Stack
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center gap-2">
          Technical Skills <Sparkles size={20} className="text-brand-cyan animate-pulse" />
        </h2>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid gap-6 md:grid-cols-2"
      >
        {skills.map((cat) => {
          const style = categoryStyles[cat.category];
          return (
            <motion.div
              key={cat.category}
              variants={categoryVariants}
              className={`glass-card rounded-2xl p-6 sm:p-8 border border-white/5 bg-slate-900/10 transition-all duration-300 ${style?.hover ?? ""}`}
            >
              <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-4">
                <div className="rounded-xl bg-slate-950 border border-white/5 p-2.5 shadow-sm">
                  {style?.icon ?? <Code size={18} />}
                </div>
                <h3
                  className={`text-base font-bold uppercase tracking-wider font-mono ${style?.text ?? "text-brand-cyan"}`}
                >
                  {cat.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {cat.items.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.04 }}
                    className="cursor-default rounded-lg border border-slate-800 bg-slate-900/40 hover:bg-slate-950 hover:border-slate-700 px-3 py-1.5 text-xs sm:text-sm font-semibold text-slate-300 hover:text-white font-mono transition-all duration-200"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
