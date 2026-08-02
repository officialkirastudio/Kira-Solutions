"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center bg-background px-6 pt-32 overflow-hidden">
      {/* Decorative Warm Backlight */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-primary/10 to-secondary/5 blur-[120px] pointer-events-none" />

      <div className="container mx-auto max-w-7xl flex flex-col-reverse lg:flex-row items-center justify-between gap-16 relative z-10">
        
        {/* Left Side: Kinetic Headline & Text */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center text-left space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4"
          >
            <span className="text-sm font-semibold uppercase tracking-widest text-primary font-mono bg-primary/5 px-3 py-1 rounded-full w-fit">
              Product Engineering Studio
            </span>
            <h1 className="text-4xl md:text-6xl font-heading font-black tracking-tight text-foreground leading-[1.05] max-w-xl">
              We Engineer Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Products</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg text-muted max-w-lg leading-relaxed font-sans"
          >
            KiRa is a premium product engineering studio. We help students, startups, and companies transform bold ideas into world-class digital experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:flex-row gap-4 pt-4 w-full lg:w-auto"
          >
            <Button variant="primary" className="w-full lg:w-auto rounded-full shadow-lg shadow-primary/20" onClick={() => {
              document.getElementById("build-with-kira")?.scrollIntoView({ behavior: "smooth" });
            }}>
              Start a Project
            </Button>
            <Button variant="outline" className="w-full lg:w-auto rounded-full" onClick={() => {
              document.getElementById("journey")?.scrollIntoView({ behavior: "smooth" });
            }}>
              Explore
            </Button>
          </motion.div>
        </div>

        {/* Right Side: Stacked Premium Mockup */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-[340px] md:w-[480px] h-[340px] md:h-[480px] flex items-center justify-center"
          >
            {/* Desktop Mockup */}
            <div className="absolute top-8 left-0 w-[280px] md:w-[380px] h-[180px] md:h-[240px] bg-white border border-foreground/5 rounded-2xl shadow-2xl p-3 flex flex-col gap-2 z-10 rotate-[-4deg]">
              <div className="flex gap-1.5 border-b border-foreground/5 pb-2">
                <div className="w-2 h-2 rounded-full bg-foreground/10" />
                <div className="w-2 h-2 rounded-full bg-foreground/10" />
                <div className="w-2 h-2 rounded-full bg-foreground/10" />
              </div>
              <div className="flex-1 bg-gradient-to-tr from-primary/5 to-secondary/5 rounded-xl border border-dashed border-primary/20 flex items-center justify-center p-4">
                <div className="w-full h-full flex flex-col justify-between">
                  <div className="w-1/3 h-3 bg-foreground/10 rounded-full" />
                  <div className="w-full h-8 bg-white/80 border border-foreground/5 rounded-lg flex items-center justify-between px-3 shadow-sm">
                    <div className="w-12 h-2 bg-foreground/15 rounded-full" />
                    <div className="w-8 h-4 bg-primary rounded-md" />
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Mockup */}
            <div className="absolute bottom-6 right-0 w-[140px] md:w-[180px] h-[260px] md:h-[340px] bg-zinc-950 border-4 border-zinc-800 rounded-[2.5rem] p-3 shadow-2xl z-20 rotate-[6deg]">
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-14 h-4 bg-black rounded-full" />
              <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-primary rounded-[2rem] p-3 flex flex-col justify-between pt-10 text-white">
                <div>
                  <div className="text-[8px] uppercase tracking-wider opacity-60 font-mono">Mobile App</div>
                  <div className="text-sm font-heading font-black mt-1">Operational</div>
                </div>
                <div className="w-full h-7 rounded-full bg-white/20 flex items-center justify-center text-[9px] font-bold">
                  Deploy Complete
                </div>
              </div>
            </div>

            {/* Float Badge */}
            <div className="absolute top-12 right-12 p-4 glass rounded-2xl border border-green-500/20 shadow-lg flex items-center gap-2 z-30 animate-bounce">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
              <span className="w-2 h-2 rounded-full bg-green-500 absolute" />
              <span className="text-[9px] font-bold text-foreground font-mono">ALL SYSTEMS OK</span>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
