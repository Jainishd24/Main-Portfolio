"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { testimonials } from "@/data/portfolioData";

export default function Testimonials() {
  const [idx, setIdx] = useState(0);

  const handleNext = () => {
    setIdx((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-20 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col gap-3 mb-12 text-center items-center">
        <span className="text-xs uppercase tracking-widest text-brand-cyan font-bold font-mono">
          Endorsements
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center gap-2">
          Testimonials <Sparkles size={20} className="text-brand-cyan animate-pulse" />
        </h2>
        <p className="text-slate-400 text-sm sm:text-base max-w-md mt-2">
          What engineers and leaders say about my technical skills, performance, and collaboration style.
        </p>
      </div>

      {/* Carousel Core */}
      <div className="max-w-3xl mx-auto w-full relative px-6">
        
        {/* Quote symbol */}
        <div className="absolute -top-6 left-6 text-brand-cyan/15 select-none pointer-events-none">
          <Quote size={80} />
        </div>

        <div className="relative overflow-hidden min-h-[220px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="glass-card rounded-3xl p-8 sm:p-10 border border-white/5 bg-slate-900/10 w-full relative z-10"
            >
              {/* Quote text */}
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed italic mb-6">
                &ldquo;{testimonials[idx].text}&rdquo;
              </p>

              {/* Author profile */}
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-cyan to-brand-violet p-[1.5px]">
                  <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center text-[10px] font-bold text-brand-cyan font-mono select-none">
                    {testimonials[idx].avatar}
                  </div>
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-white tracking-tight">
                    {testimonials[idx].name}
                  </h4>
                  <p className="text-[10px] sm:text-xs text-slate-500 font-mono mt-0.5">
                    {testimonials[idx].role} @ <span className="text-brand-cyan">{testimonials[idx].company}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel controls */}
        <div className="flex justify-center items-center gap-4 mt-6 relative z-20">
          <button
            onClick={handlePrev}
            className="rounded-xl border border-slate-800 bg-slate-950 hover:bg-slate-900 text-slate-400 hover:text-white p-2.5 transition-colors cursor-pointer"
            aria-label="Previous Testimonial"
          >
            <ChevronLeft size={16} />
          </button>
          
          {/* Pagination Indicators */}
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === i ? "w-6 bg-brand-cyan" : "w-1.5 bg-slate-800"
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="rounded-xl border border-slate-800 bg-slate-950 hover:bg-slate-900 text-slate-400 hover:text-white p-2.5 transition-colors cursor-pointer"
            aria-label="Next Testimonial"
          >
            <ChevronRight size={16} />
          </button>
        </div>

      </div>
    </section>
  );
}
