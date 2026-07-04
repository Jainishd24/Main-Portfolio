"use client";

import { motion } from "framer-motion";
import { User, Terminal, Cpu, Database } from "lucide-react";
import { profile } from "@/data/portfolioData";

export default function About() {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  const strengths = [
    {
      icon: <Terminal size={20} className="text-brand-cyan" />,
      title: "Backend Engineering",
      desc: "Architecting modular, structured API routes, controllers, and middlewares in Express/Node.",
    },
    {
      icon: <Database size={20} className="text-brand-emerald" />,
      title: "Database Optimization",
      desc: "Designing MongoDB schemas, indexes, and write operations for performance.",
    },
    {
      icon: <Cpu size={20} className="text-brand-violet" />,
      title: "Cloud & Security",
      desc: "Deploying production builds with AWS services, configuring static hosting, CDNs, and JWT keys.",
    },
  ];

  return (
    <section id="about" className="py-20 scroll-mt-20">
      <div className="flex flex-col gap-3 mb-10">
        <span className="text-xs uppercase tracking-widest text-brand-cyan font-bold font-mono">
          Background
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Building Impactful, Scalable Solutions
        </h2>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main Narrative Card */}
        <motion.div
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="lg:col-span-2 glass-card rounded-3xl p-8 sm:p-10 border border-white/5 bg-slate-900/10 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="rounded-xl border border-brand-cyan/20 bg-brand-cyan/10 p-2.5 text-brand-cyan">
                <User size={22} />
              </div>
              <span className="text-lg font-semibold text-white">Professional Summary</span>
            </div>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-6 font-medium">
              {profile.summary}
            </p>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Skilled in JavaScript, TypeScript, Node.js, Express.js, MongoDB, React.js, and AWS deployment, with practical exposure to scalable systems, authorization mechanisms, and API optimization. Actively looking for internships to help team building scalable, performant architectures.
            </p>
          </div>
        </motion.div>

        {/* Strengths / Focus Areas */}
        <div className="flex flex-col gap-4">
          {strengths.map((item, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1 }}
              className="glass-card rounded-2xl p-6 border border-white/5 bg-slate-900/10 hover:border-white/10 flex gap-4"
            >
              <div className="shrink-0 rounded-xl bg-slate-800/80 p-3 h-fit border border-white/5">
                {item.icon}
              </div>
              <div>
                <h3 className="font-semibold text-white mb-1.5">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
