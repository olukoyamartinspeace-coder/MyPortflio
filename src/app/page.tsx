import React from "react";
import { Marquee } from "@/components/ui/Marquee";
import { Navbar } from "@/components/ui/Navbar";
import {
  Hero,
  About,
  Skills,
  Projects,
  Testimonials,
  Services,
  Blog,
  Resume,
  Contact
} from "@/components/sections";

import { HeroScene } from "@/components/canvas/HeroScene";

export default function Page() {
  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-hidden">
      <Navbar />
      {/* 3D Canvas injected behind */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <HeroScene />
      </div>

      <div className="relative z-10">
        <Hero />

        <div className="py-12 border-y border-white/5 bg-background/50 backdrop-blur-sm">
          <Marquee />
        </div>

        <About />
        <Skills />
        <Projects />
        <Testimonials />
        <Services />
        <Blog />
        <Resume />
        <Contact />
      </div>
    </main>
  );
}

