"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, CheckCircle } from "lucide-react";
import { experience } from "@/data/portfolioData";

export default function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  // Associate skills to internships to show recruiters what he used in practice
  const jobTech: { [key: string]: string[] } = {
    "Webito Infotech": ["Node.js", "Express.js", "MongoDB", "Postman", "REST APIs", "JWT Auth"],
    "Trio India (AWS Partner)": ["HTML5", "CSS3", "JavaScript", "AWS S3", "CloudFront CDN", "Agile"],
  };

  return (
    <section id="experience" className="py-20 scroll-mt-20">
      <div className="flex flex-col gap-3 mb-12">
        <span className="text-xs uppercase tracking-widest text-brand-cyan font-bold font-mono">
          Career
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center gap-2.5">
          Professional Experience
        </h2>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="relative border-l border-slate-800 ml-4 sm:ml-6 pl-6 sm:pl-8 space-y-12"
      >
        {experience.map((job, index) => {
          const companyKey = job.company.includes("Trio") ? "Trio India (AWS Partner)" : job.company;
          return (
            <motion.div
              key={index}
              variants={cardVariants}
              className="relative"
            >
              {/* Timeline dot */}
              <span className="absolute -left-[35px] sm:-left-[43px] top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 border border-slate-700 text-brand-cyan">
                <Briefcase size={12} />
              </span>

              <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/5 bg-slate-900/10 hover:border-brand-cyan/20">
                {/* Header Info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-white/5 pb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white tracking-tight">
                      {job.role}
                    </h3>
                    <p className="text-base font-semibold text-brand-cyan mt-1">
                      {job.company}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-500 font-mono">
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

                {/* Highlights List */}
                <ul className="space-y-3 mb-6">
                  {job.highlights.map((highlight, hIdx) => (
                    <li key={hIdx} className="flex gap-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                      <CheckCircle size={16} className="text-brand-emerald shrink-0 mt-1" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech tags used in job */}
                {jobTech[companyKey] && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {jobTech[companyKey].map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="rounded-lg bg-slate-900 border border-white/5 px-2.5 py-1 text-xs font-semibold text-slate-400 font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
