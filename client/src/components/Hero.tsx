import { Button } from "@/components/ui/button";
import { ChevronDown, Github, Linkedin, Mail } from "lucide-react";
import { useEffect, useRef } from "react";

export default function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);

  // Smooth gradient animation
  useEffect(() => {
    let x = 0;
    const animate = () => {
      x += 0.2;
      if (bgRef.current) {
        bgRef.current.style.backgroundPosition = `${x}% 50%`;
      }
      requestAnimationFrame(animate);
    };
    animate();
  }, []);

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">

      {/* 🔥 LIGHTER ANIMATED BACKGROUND */}
      <div
        ref={bgRef}
        className="absolute inset-0 
        bg-[linear-gradient(270deg,#12151c,#1f1b2e,#12151c)] 
        bg-[length:400%_400%] opacity-95"
      />

      {/* ✨ Soft overlay for premium feel */}
      <div className="absolute inset-0 bg-black/20" />

      {/* 🌈 Glow blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-400/25 blur-[120px] rounded-full" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-400/25 blur-[120px] rounded-full" />

      {/* Content */}
      <div className="relative z-10 max-w-3xl text-center">

        {/* Name */}
        <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
          Anushree{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
            Dhanashetti
          </span>
        </h1>

        {/* Role */}
        <p className="mt-5 text-xl md:text-2xl text-cyan-400 font-semibold tracking-wide">
          CSE Student | Web Developer | GenAI Enthusiast
        </p>

        {/* Tagline */}
        <p className="mt-4 text-gray-300 max-w-xl mx-auto text-lg leading-relaxed">
          Crafting modern web experiences and intelligent solutions with a focus on performance, design, and impact.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={scrollToProjects}
            className="px-8 py-6 text-lg font-semibold rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-black hover:opacity-90 transition"
          >
            View Projects
          </Button>

          <Button
            variant="outline"
            onClick={scrollToContact}
            className="px-8 py-6 text-lg font-semibold rounded-xl border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 transition"
          >
            Contact Me
          </Button>
        </div>

        {/* Social Icons */}
        <div className="mt-10 flex justify-center gap-6">
          <a href="mailto:anushreedhanashetti@gmail.com">
            <Mail className="w-6 h-6 text-gray-400 hover:text-cyan-400 transition" />
          </a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">
            <Github className="w-6 h-6 text-gray-400 hover:text-cyan-400 transition" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
            <Linkedin className="w-6 h-6 text-gray-400 hover:text-cyan-400 transition" />
          </a>
        </div>
      </div>

      {/* ⬇️ Scroll Arrow (WORKING) */}
      <div
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer group"
      >
        <div className="p-3 rounded-full border border-cyan-400/30 group-hover:border-cyan-400 transition">
          <ChevronDown className="w-6 h-6 text-cyan-400 animate-bounce" />
        </div>
      </div>
    </section>
  );
}