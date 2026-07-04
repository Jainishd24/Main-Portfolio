"use client";

import { useState } from "react";
import { Mail, Phone, Copy, Check, Send } from "lucide-react";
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
      <div className="flex flex-col gap-3 mb-10 text-center items-center">
        <span className="text-xs uppercase tracking-widest text-brand-cyan font-bold font-mono">
          Reach Out
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Let&apos;s Build Something Great Together
        </h2>
        <p className="text-slate-400 text-sm sm:text-base max-w-lg mt-2">
          Open to full-stack, backend, frontend, and software engineering internship opportunities. Let&apos;s connect!
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 max-w-3xl mx-auto w-full">
        
        {/* Email card */}
        <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/5 bg-slate-900/10 flex flex-col justify-between min-h-[200px]">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="rounded-xl border border-brand-cyan/20 bg-brand-cyan/10 p-2.5 text-brand-cyan">
                <Mail size={20} />
              </span>
              <span className="text-xs font-semibold text-white font-mono uppercase tracking-wider">Email</span>
            </div>
            <p className="text-slate-300 text-sm sm:text-base font-semibold break-all">
              {profile.email}
            </p>
          </div>
          <button
            onClick={handleCopyEmail}
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-500 hover:bg-slate-800 text-slate-300 py-3.5 text-xs font-semibold uppercase tracking-wider transition-colors w-full cursor-pointer"
          >
            {copied ? (
              <>
                <Check size={14} className="text-brand-emerald" />
                Copied to Clipboard
              </>
            ) : (
              <>
                <Copy size={14} />
                Copy Email Address
              </>
            )}
          </button>
        </div>

        {/* Phone card */}
        <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/5 bg-slate-900/10 flex flex-col justify-between min-h-[200px]">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="rounded-xl border border-brand-emerald/20 bg-brand-emerald/10 p-2.5 text-brand-emerald">
                <Phone size={20} />
              </span>
              <span className="text-xs font-semibold text-white font-mono uppercase tracking-wider">Phone</span>
            </div>
            <p className="text-slate-300 text-sm sm:text-base font-semibold">
              {profile.phone}
            </p>
          </div>
          <a
            href={`tel:${profile.phone.replace(/\s/g, "")}`}
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-500 hover:bg-slate-800 text-slate-300 py-3.5 text-xs font-semibold uppercase tracking-wider transition-colors w-full text-center"
          >
            Call Directly
          </a>
        </div>

      </div>
    </section>
  );
}
