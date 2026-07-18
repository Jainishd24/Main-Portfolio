"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, Calendar, MapPin, ShieldCheck, Cpu } from "lucide-react";
import { education, certifications } from "@/data/portfolioData";

export default function EducationCertifications() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  };

  return (
    <section id="education" className="py-20 scroll-mt-20">
      <div className="grid gap-12 lg:grid-cols-2">
        
        {/* Education Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-8"
        >
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-widest text-brand-cyan font-bold font-mono">
              Academic
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-white flex items-center gap-2.5">
              Education <GraduationCap size={24} className="text-brand-cyan" />
            </h2>
          </div>

          <div className="space-y-6">
            {education.map((edu, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="glass-card rounded-2xl p-6 border border-white/5 bg-slate-900/10 hover:border-brand-cyan/20"
              >
                <h3 className="text-lg font-bold text-white tracking-tight">
                  {edu.degree}
                </h3>
                <p className="text-sm font-semibold text-brand-violet mt-1 font-mono">
                  {edu.school}
                </p>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  {edu.details}
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-2 mt-4 text-xs text-slate-500 font-mono">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={13} />
                    {edu.period}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin size={13} />
                    {edu.location}
                  </span>
                  {edu.gpa && (
                    <span className="flex items-center gap-1.5 text-brand-emerald font-bold">
                      <ShieldCheck size={13} />
                      {edu.gpa}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-8"
        >
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-widest text-brand-emerald font-bold font-mono">
              Credentials
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-white flex items-center gap-2.5">
              Certifications & Badges <Award size={24} className="text-brand-emerald" />
            </h2>
          </div>

          <div className="space-y-4">
            {certifications.map((cert, idx) => {
              const isCloudOrAI = cert.name.toLowerCase().includes("aws") || cert.name.toLowerCase().includes("genai") || cert.name.toLowerCase().includes("vertex");
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className={`glass-card rounded-2xl p-5 border flex gap-4 ${
                    isCloudOrAI 
                      ? "border-brand-emerald/20 bg-slate-950/20 hover:border-brand-emerald/40" 
                      : "border-white/5 bg-slate-900/10 hover:border-brand-cyan/20"
                  }`}
                >
                  <div className={`shrink-0 rounded-xl p-2.5 h-fit border ${
                    isCloudOrAI 
                      ? "bg-brand-emerald/10 border-brand-emerald/20 text-brand-emerald" 
                      : "bg-slate-800 border-white/5 text-slate-400"
                  }`}>
                    <Cpu size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-sm sm:text-base font-bold text-white tracking-tight truncate pr-2">
                        {cert.name}
                      </h3>
                      <span className="shrink-0 rounded-full bg-slate-900 border border-white/5 px-2.5 py-0.5 text-[9px] font-semibold text-slate-500 font-mono">
                        {cert.date}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-brand-violet mt-0.5 font-mono">
                      {cert.issuer}
                    </p>
                    {cert.detail && (
                      <p className="text-[11px] sm:text-xs text-slate-400 leading-relaxed mt-2 pl-2 border-l border-slate-700/60">
                        {cert.detail}
                      </p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
