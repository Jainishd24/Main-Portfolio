"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, FolderOpen, ArrowRight, Github, Linkedin, CornerDownLeft } from "lucide-react";
import { projects, navLinks } from "@/data/portfolioData";

interface CommandPaletteProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export default function CommandPalette({ isOpen, setIsOpen }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);



  // Keyboard shortcut Ctrl+K / Cmd+K listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen(!isOpen);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, setIsOpen]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setQuery("");
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Click outside listener
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, setIsOpen]);

  // Build commands lists
  const navigationItems = navLinks.map(link => ({
    title: `Go to ${link.label}`,
    category: "Navigation",
    icon: <ArrowRight size={16} />,
    action: () => {
      const element = document.getElementById(link.href.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
      setIsOpen(false);
    }
  }));

  const actionItems = [
    {
      title: "Visit GitHub",
      category: "External Link",
      icon: <Github size={16} />,
      action: () => {
        window.open("https://github.com/Jainishd24", "_blank");
        setIsOpen(false);
      }
    },
    {
      title: "Visit LinkedIn",
      category: "External Link",
      icon: <Linkedin size={16} />,
      action: () => {
        window.open("https://www.linkedin.com/in/jainish-devpura/", "_blank");
        setIsOpen(false);
      }
    }
  ];

  const projectItems = projects.map(p => ({
    title: `View Project: ${p.title}`,
    category: "Projects",
    icon: <FolderOpen size={16} />,
    action: () => {
      const element = document.getElementById("projects");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
      setIsOpen(false);
    }
  }));

  const allItems = [...navigationItems, ...actionItems, ...projectItems];

  // Filter commands
  const filteredItems = allItems.filter(item =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  );

  // Handle Keyboard Navigation inside palette
  useEffect(() => {
    const handleNav = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % filteredItems.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filteredItems.length) % filteredItems.length);
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (filteredItems[selectedIndex]) {
          filteredItems[selectedIndex].action();
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleNav);
    return () => window.removeEventListener("keydown", handleNav);
  }, [isOpen, filteredItems, selectedIndex, setIsOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4">
          {/* Backdrop blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ duration: 0.15 }}
            ref={containerRef}
            className="w-full max-w-xl glass-panel rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[50vh] border border-white/10"
          >
            {/* Search Input bar */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/5 bg-slate-950/20">
              <Search className="text-slate-400 shrink-0" size={18} />
              <input
                ref={inputRef}
                value={query}
                onChange={e => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Type a command or search..."
                className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
              />
              <span className="text-[10px] text-slate-500 font-mono border border-white/10 px-1.5 py-0.5 rounded select-none shrink-0">
                ESC
              </span>
            </div>

            {/* List Results */}
            <div className="flex-1 overflow-y-auto p-2 space-y-1 scrollbar-thin">
              {filteredItems.length > 0 ? (
                filteredItems.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={item.action}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all duration-150 text-left ${
                      idx === selectedIndex
                        ? "bg-brand-cyan/10 border border-brand-cyan/20 text-white"
                        : "border border-transparent text-slate-300 hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`p-1.5 rounded-lg ${
                        idx === selectedIndex ? "text-brand-cyan" : "text-slate-400"
                      }`}>
                        {item.icon}
                      </span>
                      <div>
                        <div className="text-xs font-semibold">{item.title}</div>
                        <div className="text-[9px] uppercase font-bold tracking-wider text-slate-500 font-mono mt-0.5">
                          {item.category}
                        </div>
                      </div>
                    </div>
                    {idx === selectedIndex && (
                      <span className="flex items-center gap-1 text-[9px] text-brand-cyan font-mono border border-brand-cyan/25 px-1.5 py-0.5 rounded">
                        <span>Enter</span>
                        <CornerDownLeft size={8} />
                      </span>
                    )}
                  </button>
                ))
              ) : (
                <div className="py-8 text-center text-xs text-slate-500 font-mono">
                  No commands found for &quot;{query}&quot;
                </div>
              )}
            </div>

            {/* Keyboard hint footer */}
            <div className="px-4 py-2 border-t border-white/5 bg-slate-950/30 flex items-center justify-between text-[9px] text-slate-500 font-mono select-none">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-0.5">↑↓ Navigate</span>
                <span className="flex items-center gap-0.5">↵ Select</span>
              </div>
              <span>Command Palette v1.0</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
