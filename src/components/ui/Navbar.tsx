"use client";

import { useState, useEffect } from "react";
import { Menu, X, Search } from "lucide-react";
import { navLinks, profile } from "@/data/portfolioData";
import CommandPalette from "./CommandPalette";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isCmdPaletteOpen, setIsCmdPaletteOpen] = useState(false);

  // Sync scroll positioning & Scroll Spy active section
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Scroll Spy active tracking logic
      const sections = navLinks.map(l => l.href.substring(1));
      let currentActive = "";
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          // If top of section is close to top of viewport
          if (rect.top <= 120 && rect.bottom >= 120) {
            currentActive = `#${section}`;
            break;
          }
        }
      }
      setActiveSection(currentActive);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial invocation
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);



  return (
    <>
      <header
        className={`fixed top-4 inset-x-0 z-40 transition-all duration-300 px-6 max-w-5xl mx-auto`}
      >
        <nav 
          className={`flex items-center justify-between px-6 py-3.5 rounded-full border transition-all duration-300 ${
            scrolled
              ? "bg-bg-dark/75 backdrop-blur-md border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
              : "bg-bg-dark/40 backdrop-blur-sm border-white/5"
          }`}
        >
          {/* Logo */}
          <a
            href="#"
            className="group text-lg font-bold tracking-tight text-white font-mono"
          >
            JD<span className="text-brand-cyan group-hover:text-brand-violet transition-colors">.</span>
          </a>

          {/* Desktop Navigation Links */}
          <ul className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`text-xs font-semibold uppercase tracking-wider font-mono transition-colors ${
                    activeSection === link.href
                      ? "text-brand-cyan"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Toolbar Actions */}
          <div className="flex items-center gap-3">
            {/* Search/Command Palette trigger shortcut badge */}
            <button
              onClick={() => setIsCmdPaletteOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 border border-white/5 bg-slate-950/40 text-slate-400 hover:text-white px-3 py-1.5 rounded-full text-xs font-mono font-medium transition-all"
              title="Search command menu (Ctrl+K)"
            >
              <Search size={13} />
              <span>Search</span>
              <span className="bg-slate-900 border border-white/10 px-1 py-0.5 rounded text-[9px] text-slate-500 font-bold">
                Ctrl K
              </span>
            </button>

            {/* Mobile-only Search Button */}
            <button
              onClick={() => setIsCmdPaletteOpen(true)}
              className="sm:hidden p-2 text-slate-400 hover:text-white transition-colors"
              title="Open search menu"
            >
              <Search size={18} />
            </button>



            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-slate-400 hover:text-white transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation Panel */}
        {isOpen && (
          <div className="md:hidden absolute top-full left-6 right-6 mt-3 bg-bg-dark/95 border border-white/10 px-6 py-6 flex flex-col gap-4 rounded-3xl shadow-2xl backdrop-blur-xl animate-[fade-in_0.2s_ease-out]">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`text-sm font-semibold uppercase tracking-wider font-mono py-1.5 transition-colors ${
                  activeSection === link.href ? "text-brand-cyan" : "text-slate-300 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Render Command Palette */}
      <CommandPalette isOpen={isCmdPaletteOpen} setIsOpen={setIsCmdPaletteOpen} />
    </>
  );
}
