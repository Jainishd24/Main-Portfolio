"use client";

import { Mail, ArrowUp, Github, Linkedin, Calendar } from "lucide-react";
import { profile, navLinks } from "@/data/portfolioData";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/5 bg-[#030712]/80 backdrop-blur-md py-12 mt-20">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* Top Row: Links and Back to Top */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8 border-b border-white/5 pb-8">
          
          {/* Logo & Section mapping */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <a href="#" className="text-xl font-bold tracking-tight text-white font-mono">
              JD<span className="text-brand-cyan">.</span>
            </a>
            <p className="text-xs text-slate-500 font-mono mt-2 max-w-xs">
              Computer Science undergraduate student focusing on scaling full-stack backends and deploying multi-agent AI ecosystems.
            </p>
          </div>

          {/* Quick links list */}
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-xs font-semibold uppercase tracking-wider font-mono text-slate-400 hover:text-brand-cyan transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Floating Back to Top */}
          <button
            onClick={handleScrollToTop}
            className="group rounded-xl border border-white/5 bg-slate-950 hover:bg-slate-900 text-slate-400 hover:text-white p-3 transition-all hover:scale-105 cursor-pointer shadow-[0_4px_15px_rgba(0,0,0,0.4)]"
            title="Back to Top"
            aria-label="Scroll back to top"
          >
            <ArrowUp size={16} className="transform group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Bottom Row: Copyrights & Socials */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <p className="text-xs sm:text-sm font-semibold text-white font-mono">
              &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
            </p>
            <p className="text-[10px] text-slate-500 mt-1 font-mono">
              Designed & engineered with Next.js App Router, Tailwind CSS v4, and Framer Motion.
            </p>
          </div>

          {/* Social connections */}
          <div className="flex items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-slate-950 border border-white/5 hover:border-brand-cyan/40 p-2.5 text-slate-400 hover:text-white transition-all"
              aria-label="GitHub Account"
            >
              <Github size={16} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-slate-950 border border-white/5 hover:border-brand-cyan/40 p-2.5 text-slate-400 hover:text-white transition-all"
              aria-label="LinkedIn Account"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-xl bg-slate-950 border border-white/5 hover:border-brand-cyan/40 p-2.5 text-slate-400 hover:text-white transition-all"
              aria-label="Send Email Link"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
