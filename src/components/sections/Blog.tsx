"use client";

import { motion } from "framer-motion";
import { BookOpen, Calendar, Clock, ArrowUpRight, Sparkles } from "lucide-react";
import { blogPosts } from "@/data/portfolioData";

export default function Blog() {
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

  return (
    <section id="blog" className="py-20 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col gap-3 mb-12">
        <span className="text-xs uppercase tracking-widest text-brand-cyan font-bold font-mono">
          Publications
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center gap-2">
          Technical Articles <Sparkles size={20} className="text-brand-cyan animate-pulse" />
        </h2>
        <p className="text-slate-400 text-sm sm:text-base max-w-lg mt-2">
          Sharing deep dives on artificial intelligence workflows, backend infrastructure design, and system optimizations.
        </p>
      </div>

      {/* Articles Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {blogPosts.map((post, index) => (
          <motion.article
            key={post.slug}
            variants={itemVariants}
            className="group glass-card rounded-3xl p-6 border border-white/5 bg-slate-900/10 hover:border-brand-cyan/25 flex flex-col justify-between hover:bg-slate-950/20"
          >
            <div>
              {/* Meta information */}
              <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono mb-4 border-b border-white/5 pb-3">
                <span className="flex items-center gap-1.5">
                  <Calendar size={12} />
                  {post.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock size={12} />
                  {post.readTime}
                </span>
              </div>

              {/* Tag Badges */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg bg-slate-950 border border-white/5 px-2 py-0.5 text-[9px] font-bold text-slate-400 font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-brand-cyan transition-colors duration-200">
                {post.title}
              </h3>

              {/* Excerpt */}
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mt-2.5">
                {post.excerpt}
              </p>
            </div>

            {/* Read Article trigger */}
            <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400 group-hover:text-brand-cyan transition-colors">
              <span className="flex items-center gap-1.5 font-mono">
                <BookOpen size={13} />
                Read Article
              </span>
              <ArrowUpRight size={14} className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>

          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
