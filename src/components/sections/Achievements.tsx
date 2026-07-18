"use client";

import { motion } from "framer-motion";
import { Trophy, Award, Code, GraduationCap, Users, Globe, Sparkles } from "lucide-react";
import { achievements } from "@/data/portfolioData";

export default function Achievements() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  };

  // Icon lookup helper
  const getIcon = (name: string) => {
    switch (name) {
      case "trophy":
        return <Trophy className="text-yellow-500 animate-pulse" size={20} />;
      case "award":
        return <Award className="text-brand-cyan" size={20} />;
      case "code":
        return <Code className="text-brand-emerald" size={20} />;
      case "graduation-cap":
        return <GraduationCap className="text-brand-violet" size={20} />;
      case "users":
        return <Users className="text-cyan-400" size={20} />;
      case "globe":
        return <Globe className="text-emerald-400" size={20} />;
      default:
        return <Award className="text-slate-400" size={20} />;
    }
  };

  // Background hover classes matching categories
  const hoverBorders: { [key: string]: string } = {
    "Hackathons": "hover:border-yellow-500/30 hover:shadow-[0_0_20px_rgba(234,179,8,0.04)]",
    "Certifications": "hover:border-brand-cyan/30 hover:shadow-[0_0_20px_rgba(6,182,212,0.04)]",
    "Open Source": "hover:border-brand-emerald/30 hover:shadow-[0_0_20px_rgba(16,185,129,0.04)]",
    "Academic": "hover:border-brand-violet/30 hover:shadow-[0_0_20px_rgba(139,92,246,0.04)]",
    "Workshops": "hover:border-cyan-400/30 hover:shadow-[0_0_20px_rgba(34,211,238,0.04)]",
    "Developer Communities": "hover:border-emerald-400/30 hover:shadow-[0_0_20px_rgba(52,211,153,0.04)]",
  };

  return (
    <section id="achievements" className="py-20 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col gap-3 mb-12">
        <span className="text-xs uppercase tracking-widest text-brand-cyan font-bold font-mono">
          Milestones
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center gap-2">
          Key Achievements <Sparkles size={20} className="text-brand-cyan animate-pulse" />
        </h2>
      </div>

      {/* Grid wrapper */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {achievements.map((item, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className={`glass-card rounded-2xl p-6 border border-white/5 bg-slate-900/10 hover:bg-slate-950/20 flex gap-4 transition-all duration-300 ${hoverBorders[item.category] || "hover:border-brand-cyan/20"}`}
          >
            {/* Round Icon box */}
            <div className="shrink-0 rounded-xl bg-slate-950 border border-white/5 p-3 h-fit shadow-sm">
              {getIcon(item.iconName)}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500 font-mono">
                  {item.category}
                </span>
                <span className="text-[9px] font-semibold text-slate-600 font-mono">
                  {item.date}
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white tracking-tight mt-1">
                {item.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed mt-2">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
