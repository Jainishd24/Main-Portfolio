"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import GithubActivity from "@/components/sections/GithubActivity";
import EducationCertifications from "@/components/sections/EducationCertifications";
import Contact from "@/components/sections/Contact";
import LoadingScreen from "@/components/ui/LoadingScreen";
import CustomCursor from "@/components/ui/CustomCursor";
import { motion, useScroll, useSpring } from "framer-motion";

export default function Home() {
  const [loading, setLoading] = useState(true);

  // Scroll progress tracker
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <>
      {/* Boot Loading Animation Screen */}
      <LoadingScreen onComplete={() => setLoading(false)} />

      {!loading && (
        <>
          {/* Custom Cursor spotlight tracking */}
          <CustomCursor />

          {/* Top Viewport Scroll Progress Bar */}
          <motion.div
            className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-cyan via-brand-violet to-brand-emerald origin-[0%] z-[9999] pointer-events-none"
            style={{ scaleX }}
          />

          {/* Navigation Bar */}
          <Navbar />

          {/* Main Portfolio Sections wrapper */}
          <main className="max-w-5xl mx-auto px-6 pt-28 pb-12 flex-1 flex flex-col gap-16 sm:gap-24 relative z-10">
            {/* Sections */}
            <Hero />
            
            <About />
            
            <Skills />
            
            <Experience />
            
            <Projects />

            <GithubActivity />
            
            <EducationCertifications />

            <Contact />
          </main>

          {/* Footer details */}
          <Footer />
        </>
      )}
    </>
  );
}
