"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, ArrowRight, Github, Linkedin, Sparkles, Code } from "lucide-react";
import { profile } from "@/data/portfolioData";

export default function Hero() {
  const [titleIdx, setTitleIdx] = useState(0);

  // Cycle through titles every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIdx((prev) => (prev + 1) % profile.titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  // Floating background code blocks
  const codeSnippets = [
    { text: "const rag = new RAGPipeline();", top: "15%", left: "10%", delay: 0 },
    { text: "await db.connect();", top: "45%", left: "5%", delay: 2 },
    { text: "const chunks = splitText(pdf);", top: "75%", left: "12%", delay: 4 },
    { text: "import { motion } from 'framer-motion';", top: "25%", right: "8%", delay: 1 },
    { text: "app.use('/api/auth', authRoutes);", top: "60%", right: "12%", delay: 3 },
    { text: "const [auth, jwt] = useAuth();", top: "80%", right: "6%", delay: 5 },
  ];

  return (
    <section className="min-h-[85vh] flex flex-col justify-center py-12 md:py-20 relative overflow-hidden">
      {/* Subtle floating code snippets background */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden opacity-[0.2] dark:opacity-[0.15]">
        {codeSnippets.map((snippet, idx) => (
          <motion.div
            key={idx}
            initial={{ y: 20, opacity: 0 }}
            animate={{ 
              y: [-15, 15, -15], 
              opacity: [0.3, 0.7, 0.3] 
            }}
            transition={{ 
              duration: 8, 
              repeat: Infinity, 
              delay: snippet.delay,
              ease: "easeInOut" 
            }}
            className="absolute font-mono text-[10px] sm:text-xs text-brand-cyan bg-slate-900/40 border border-white/5 rounded px-2.5 py-1"
            style={{
              top: snippet.top,
              left: snippet.left,
              right: snippet.right,
            }}
          >
            <span className="flex items-center gap-1.5">
              <Code size={10} className="text-brand-violet" />
              {snippet.text}
            </span>
          </motion.div>
        ))}

        {/* Small floating particles */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -50, 0],
              x: [0, Math.sin(i) * 20, 0],
              scale: [1, 1.3, 1],
              opacity: [0.15, 0.4, 0.15],
            }}
            transition={{
              duration: 6 + (i % 4) * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
            className="absolute w-1 h-1 bg-brand-violet rounded-full"
            style={{
              top: `${15 + (i * 7)}%`,
              left: `${10 + (i * 8)}%`,
            }}
          />
        ))}
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto flex flex-col items-center justify-center text-center relative z-10"
      >
        {/* Narrative Content */}
        <div className="flex flex-col items-center justify-center text-center">
          {/* Tagline label */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-cyan/20 bg-brand-cyan/5 w-fit mx-auto mb-6"
          >
            <Sparkles size={13} className="text-brand-cyan animate-pulse" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-brand-cyan font-mono">
              Ready to Engineer Scalable Products
            </span>
          </motion.div>

          {/* Heading Name */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4 leading-none"
          >
            <span className="text-slate-400 font-medium text-2xl sm:text-3xl block mb-2 font-mono">
              hello, world. i&apos;m
            </span>
            <span className="gradient-text-cyan-emerald font-black">
              {profile.name}
            </span>
          </motion.h1>

          {/* Animated Rotating Subtitles */}
          <motion.div
            variants={itemVariants}
            className="h-10 sm:h-12 flex items-center justify-center overflow-hidden mb-6"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={titleIdx}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="text-xl sm:text-2xl lg:text-3xl font-bold text-brand-violet font-mono border-r-2 border-brand-cyan/80 pr-1 typing-cursor"
              >
                {profile.titles[titleIdx]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          {/* One-Line Intro */}
          <motion.p
            variants={itemVariants}
            className="text-sm sm:text-lg text-slate-400 leading-relaxed max-w-xl mx-auto mb-8"
          >
            {profile.tagline}
          </motion.p>

          {/* Action Buttons Grid */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-4 mb-8"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-cyan to-brand-violet text-white font-bold px-6 py-3.5 rounded-xl hover:shadow-[0_0_25px_rgba(6,182,212,0.35)] transition-all hover:scale-105"
            >
              View Projects
              <ArrowRight size={18} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-brand-cyan/30 bg-brand-cyan/5 text-brand-cyan font-semibold px-6 py-3.5 rounded-xl hover:bg-brand-cyan/10 transition-all hover:scale-105"
            >
              Hire Me
            </a>

          </motion.div>

          {/* Social icons row */}
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center gap-4"
          >
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-slate-800 bg-slate-900/40 p-3 text-slate-400 hover:text-white hover:border-brand-cyan/35 transition-all hover:scale-110"
              aria-label="GitHub Profile"
            >
              <Github size={18} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-slate-800 bg-slate-900/40 p-3 text-slate-400 hover:text-white hover:border-brand-cyan/35 transition-all hover:scale-110"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={18} />
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
