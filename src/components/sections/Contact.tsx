"use client";

import { useState } from "react";
import { Mail, Check, Copy, Github, Linkedin, Phone } from "lucide-react";
import { profile } from "@/data/portfolioData";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-20 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col gap-3 mb-12 text-center items-center">
        <span className="text-xs uppercase tracking-widest text-brand-cyan font-bold font-mono">
          Reach Out
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Let&apos;s Build Something Great Together
        </h2>
        <p className="text-slate-400 text-sm sm:text-base max-w-lg mt-2">
          Open to full-stack, backend, and software engineering roles or internships. Connect with me directly.
        </p>
      </div>

      <div className="max-w-3xl mx-auto w-full space-y-6">
        
        {/* Core contact cards */}
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Email Copy Card */}
          <div className="glass-card rounded-2xl p-5 border border-white/5 bg-slate-900/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="rounded-xl border border-brand-cyan/20 bg-brand-cyan/10 p-2.5 text-brand-cyan">
                <Mail size={18} />
              </span>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-500 font-mono">Direct Email</span>
                <p className="text-xs sm:text-sm font-semibold text-white">{profile.email}</p>
              </div>
            </div>
            <button
              onClick={handleCopyEmail}
              className="rounded-lg border border-slate-800 bg-slate-950 hover:bg-slate-900 hover:text-white p-2.5 text-slate-400 transition-all cursor-pointer"
              title="Copy email to clipboard"
            >
              {copied ? <Check size={14} className="text-brand-emerald" /> : <Copy size={14} />}
            </button>
          </div>

          {/* Phone Info Card */}
          <div className="glass-card rounded-2xl p-5 border border-white/5 bg-slate-900/10 flex items-center gap-3">
            <span className="rounded-xl border border-brand-violet/20 bg-brand-violet/10 p-2.5 text-brand-violet">
              <Phone size={18} />
            </span>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-500 font-mono">Phone Number</span>
              <p className="text-xs sm:text-sm font-semibold text-white">
                <a href={`tel:${profile.phone}`} className="hover:text-brand-cyan transition-colors">
                  {profile.phone}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Social connections */}
        <div className="grid grid-cols-2 gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card rounded-2xl p-5 border border-white/5 bg-slate-900/10 hover:border-brand-cyan/20 hover:scale-103 flex flex-col items-center justify-center text-center transition-all"
          >
            <Github size={24} className="text-slate-400 group-hover:text-white mb-2 animate-[pulse_3s_infinite]" />
            <span className="text-xs font-bold text-slate-400 font-mono">GitHub</span>
          </a>
          
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card rounded-2xl p-5 border border-white/5 bg-slate-900/10 hover:border-brand-cyan/20 hover:scale-103 flex flex-col items-center justify-center text-center transition-all"
          >
            <Linkedin size={24} className="text-blue-500 mb-2" />
            <span className="text-xs font-bold text-slate-400 font-mono">LinkedIn</span>
          </a>
        </div>

        {/* Active Status board */}
        <div className="glass-card rounded-2xl p-5 border border-brand-emerald/15 bg-brand-emerald/5 flex items-center justify-center gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-brand-emerald animate-pulse shrink-0" />
          <span className="text-xs font-bold text-brand-emerald uppercase tracking-wider font-mono text-center">
            Currently open for Full Time & Internship Roles
          </span>
        </div>

      </div>
    </section>
  );
}
