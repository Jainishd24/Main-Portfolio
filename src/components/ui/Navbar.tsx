"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowDownToLine } from "lucide-react";
import { navLinks, profile } from "@/data/portfolioData";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-bg-dark/80 backdrop-blur-md border-b border-white/5 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.3)]"
          : "bg-transparent py-5"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="group text-xl font-bold tracking-tight text-white font-mono"
        >
          JD<span className="text-brand-cyan group-hover:animate-pulse">.</span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-slate-400 hover:text-brand-cyan transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Download Resume Button */}
        <a
          href={profile.resume}
          download
          className="hidden md:inline-flex items-center gap-2 rounded-full border border-brand-cyan/30 bg-brand-cyan/10 hover:bg-brand-cyan/20 px-5 py-2 text-sm font-medium text-brand-cyan transition-all hover:scale-105 duration-200"
        >
          <ArrowDownToLine size={16} />
          Resume
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-slate-400 hover:text-white transition-colors"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden absolute top-full inset-x-0 bg-bg-dark/95 border-b border-white/5 px-6 py-6 flex flex-col gap-4 shadow-2xl backdrop-blur-lg">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-base font-medium text-slate-300 hover:text-brand-cyan py-1 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={profile.resume}
            download
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-brand-cyan/40 bg-brand-cyan/10 hover:bg-brand-cyan/20 py-3 text-sm font-medium text-brand-cyan mt-2"
          >
            <ArrowDownToLine size={16} />
            Download Resume
          </a>
        </div>
      )}
    </header>
  );
}
