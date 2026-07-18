"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { User, Terminal, Cpu, Database, Award, Code, CheckCircle } from "lucide-react";
import { profile } from "@/data/portfolioData";

interface StatItem {
  label: string;
  value: number;
  suffix: string;
  icon: React.ReactNode;
}

function AnimatedCounter({ value, duration = 1.5 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    if (end === 0) return;
    
    const steps = 50;
    const stepValue = end / steps;
    const intervalTime = (duration * 1000) / steps;
    
    let currentStep = 0;
    
    const timer = setInterval(() => {
      currentStep++;
      if (currentStep >= steps) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(stepValue * currentStep));
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function About() {
  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  const strengths = [
    {
      icon: <Cpu size={20} className="text-brand-cyan" />,
      title: "Agentic AI & LLMs",
      desc: "Chaining specialized task agents with LangGraph state controllers, embedding databases, and custom system prompts.",
    },
    {
      icon: <Terminal size={20} className="text-brand-violet" />,
      title: "Backend & Systems",
      desc: "Structuring clean Express routes, JWT secure nodes, role authorizations, and optimizing MongoDB indexing.",
    },
    {
      icon: <Database size={20} className="text-brand-emerald" />,
      title: "Full Stack Execution",
      desc: "Delivering fast dynamic interfaces in Next.js/React integrated smoothly with robust microservices.",
    },
  ];

  const stats: StatItem[] = [
    { 
      label: "Projects Built", 
      value: 12, 
      suffix: "+", 
      icon: <Code className="text-brand-cyan" size={18} /> 
    },
    { 
      label: "Technologies", 
      value: 25, 
      suffix: "+", 
      icon: <Cpu className="text-brand-violet" size={18} /> 
    },
    { 
      label: "GitHub Commits", 
      value: 640, 
      suffix: "+", 
      icon: <Terminal className="text-brand-emerald" size={18} /> 
    },
    { 
      label: "Hackathons", 
      value: 4, 
      suffix: "", 
      icon: <Award className="text-yellow-500" size={18} /> 
    },
    { 
      label: "Certifications", 
      value: 6, 
      suffix: "+", 
      icon: <User className="text-brand-cyan" size={18} /> 
    },
  ];

  return (
    <section id="about" className="py-20 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col gap-3 mb-12">
        <span className="text-xs uppercase tracking-widest text-brand-cyan font-bold font-mono">
          Biography
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
          About Jainish Devpura
        </h2>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Narrative bio info (8 columns) */}
        <motion.div
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="lg:col-span-7 glass-card rounded-3xl p-8 sm:p-10 border border-white/5 bg-slate-900/10 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="rounded-xl border border-brand-cyan/20 bg-brand-cyan/10 p-2.5 text-brand-cyan">
                <User size={22} />
              </div>
              <span className="text-lg font-bold text-white font-mono">Professional Summary</span>
            </div>
            
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed mb-6 font-medium">
              I am a final year B.Tech Computer Science student at SVKM NMIMS University with a deep passion for Full Stack Development and AI Engineering.
            </p>
            
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-6">
              I love solving complex, real-world problems. My interest lies in building scalable, secure backend systems, structuring optimized database schemas, and architecting multi-agent AI ecosystems using state-of-the-art tools like LangGraph, Prompt Engineering, and RAG architectures.
            </p>

            <ul className="grid gap-3 sm:grid-cols-2 text-xs sm:text-sm text-slate-300 font-mono">
              <li className="flex items-center gap-2">
                <CheckCircle size={14} className="text-brand-emerald shrink-0" />
                <span>NMIMS University CS Student</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle size={14} className="text-brand-emerald shrink-0" />
                <span>LangGraph & AI Agents Developer</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle size={14} className="text-brand-emerald shrink-0" />
                <span>Decoupled API Architectures</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle size={14} className="text-brand-emerald shrink-0" />
                <span>MERN & Next.js Stack</span>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Strengths column (5 columns) */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {strengths.map((item, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1 }}
              className="glass-card rounded-2xl p-6 border border-white/5 bg-slate-900/10 hover:border-brand-violet/20 flex gap-4"
            >
              <div className="shrink-0 rounded-xl bg-slate-950 border border-white/5 p-3 h-fit text-slate-300 shadow-sm">
                {item.icon}
              </div>
              <div>
                <h3 className="font-bold text-white mb-1.5 text-sm sm:text-base font-mono">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Animated Statistics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8 w-full">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: index * 0.05 }}
            className="glass-card rounded-2xl p-5 border border-white/5 bg-slate-900/10 hover:border-brand-cyan/20 hover:scale-102 hover:shadow-[0_4px_20px_rgba(6,182,212,0.05)] text-center transition-all flex flex-col items-center justify-center"
          >
            <div className="rounded-full bg-slate-950 border border-white/5 p-2.5 mb-3 flex items-center justify-center">
              {stat.icon}
            </div>
            <div className="text-2xl sm:text-3xl font-black text-white mb-1 font-mono tracking-tight">
              <AnimatedCounter value={stat.value} />
              {stat.suffix}
            </div>
            <div className="text-[10px] sm:text-xs uppercase tracking-wider text-slate-500 font-bold font-mono">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
