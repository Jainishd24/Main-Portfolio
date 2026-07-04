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

export default function Home() {
  return (
    <>
      {/* Navigation bar */}
      <Navbar />

      {/* Main Page Layout */}
      <main className="max-w-6xl mx-auto px-6 pt-24 pb-12 flex-1 flex flex-col gap-12 sm:gap-20">
        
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

      {/* Footer info */}
      <Footer />
    </>
  );
}
