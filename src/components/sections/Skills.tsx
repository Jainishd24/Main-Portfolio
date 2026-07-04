"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/portfolioData";
import { Sparkles } from "lucide-react";

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const categoryVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 15 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" as const },
    },
  };

  const badgeVariants = {
    hidden: { opacity: 0, y: 5 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 },
    },
  };

  return (
    <section id="skills" className="py-20 scroll-mt-20">
      <div className="flex flex-col gap-3 mb-12">
        <span className="text-xs uppercase tracking-widest text-brand-cyan font-bold font-mono">
          Stack
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center gap-2">
          Technical Capabilities <Sparkles size={20} className="text-brand-cyan animate-pulse" />
        </h2>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {skills.map((cat, index) => (
          <motion.div
            key={index}
            variants={categoryVariants}
            className="glass-card rounded-2xl p-6 border border-white/5 bg-slate-900/10 hover:border-brand-cyan/20 hover:shadow-[0_0_20px_rgba(6,182,212,0.05)] flex flex-col justify-between"
          >
            <div>
              <h3 className="text-sm font-semibold text-brand-cyan uppercase tracking-wider font-mono mb-4 border-b border-white/5 pb-2">
                {cat.category}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {cat.items.map((skill, sIdx) => (
                  <motion.span
                    key={sIdx}
                    variants={badgeVariants}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="cursor-default rounded-full border border-slate-700 bg-slate-800/40 hover:bg-slate-800 hover:border-brand-cyan/40 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-slate-300 hover:text-white transition-all duration-200"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
