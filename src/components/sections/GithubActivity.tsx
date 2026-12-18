"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Code } from "lucide-react";
import { profile, projects } from "@/data/portfolioData";

export default function GithubActivity() {
  const username = profile.github.split("/").filter(Boolean).pop() ?? "";

  return (
    <section id="github" className="py-20 scroll-mt-20">
      <div className="flex flex-col gap-3 mb-12">
        <span className="text-xs uppercase tracking-widest text-brand-cyan font-bold font-mono">
          Open Source
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center gap-2">
          GitHub <Github size={22} className="text-brand-cyan" />
        </h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="glass-card rounded-3xl border border-white/5 bg-slate-900/10 p-6 sm:p-8 space-y-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-slate-400 leading-relaxed max-w-xl">
            My code lives on GitHub. Below is my real contribution activity and the repositories
            behind the projects on this page.
          </p>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-brand-cyan/20 bg-brand-cyan/10 hover:bg-brand-cyan/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand-cyan font-mono transition-colors shrink-0"
          >
            <Github size={14} /> @{username}
          </a>
        </div>

        {/* Real contribution graph rendered from the public GitHub profile */}
        <div className="overflow-x-auto rounded-2xl border border-white/5 bg-slate-950/60 p-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://ghchart.rshah.org/2ea043/${username}`}
            alt={`GitHub contribution graph for ${username}`}
            className="min-w-[640px] w-full h-auto"
            loading="lazy"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <a
              key={project.title}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-white/5 bg-slate-950/40 hover:border-brand-cyan/30 p-4 transition-colors flex flex-col gap-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-sm font-bold text-white group-hover:text-brand-cyan transition-colors">
                  <Code size={14} className="text-brand-cyan shrink-0" />
                  {project.title}
                </span>
                <ExternalLink size={14} className="text-slate-500 group-hover:text-brand-cyan shrink-0" />
              </div>
              <p className="text-xs text-slate-400 font-mono truncate">
                {project.tech.slice(0, 4).join(" • ")}
              </p>
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
