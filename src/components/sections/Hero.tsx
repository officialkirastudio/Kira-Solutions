"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] flex items-center bg-background px-4 sm:px-6 pt-24 pb-12 overflow-hidden">
      {/* Decorative Warm Backlight */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-primary/10 to-secondary/5 blur-[120px] pointer-events-none" />

      <div className="container mx-auto max-w-7xl flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16 relative z-10">
        
        {/* Left Side: Text */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center text-center lg:text-left space-y-6 lg:space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4"
          >
            <span className="text-sm font-semibold uppercase tracking-widest text-primary font-mono bg-primary/5 px-3 py-1 rounded-full w-fit mx-auto lg:mx-0">
              Product Engineering Studio
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-heading font-black tracking-tight text-foreground leading-[1.05] max-w-xl mx-auto lg:mx-0">
              We Engineer Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Products</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-base sm:text-lg text-muted max-w-lg leading-relaxed font-sans mx-auto lg:mx-0"
          >
            KiRa is a premium product engineering studio. We help students, startups, and companies transform bold ideas into world-class digital experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-3 pt-4 w-full lg:w-auto justify-center lg:justify-start"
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
            className="relative w-[280px] sm:w-[340px] md:w-[420px] h-[240px] sm:h-[300px] md:h-[400px] flex items-center justify-center"
          >
            {/* Desktop Mockup */}
            <div className="absolute top-4 left-0 w-[200px] sm:w-[260px] md:w-[340px] h-[130px] sm:h-[165px] md:h-[215px] bg-white border border-foreground/5 rounded-2xl shadow-2xl p-3 flex flex-col gap-2 z-10 rotate-[-4deg]">
              <div className="flex gap-1.5 border-b border-foreground/5 pb-2">
                <div className="w-2 h-2 rounded-full bg-foreground/10" />
                <div className="w-2 h-2 rounded-full bg-foreground/10" />
                <div className="w-2 h-2 rounded-full bg-foreground/10" />
              </div>
              <div className="flex-1 bg-gradient-to-tr from-primary/5 to-secondary/5 rounded-xl border border-dashed border-primary/20 flex items-center justify-center p-4">
                <div className="w-full h-full flex flex-col justify-between">
                  <div className="w-1/3 h-2 bg-foreground/10 rounded-full" />
                  <div className="w-full h-6 bg-white/80 border border-foreground/5 rounded-lg flex items-center justify-between px-3 shadow-sm">
                    <div className="w-12 h-1.5 bg-foreground/15 rounded-full" />
                    <div className="w-8 h-3 bg-primary rounded-md" />
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Mockup */}
            <div className="absolute bottom-4 right-0 w-[100px] sm:w-[130px] md:w-[160px] h-[190px] sm:h-[235px] md:h-[300px] bg-zinc-950 border-4 border-zinc-800 rounded-[2.5rem] p-2 shadow-2xl z-20 rotate-[6deg]">
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-10 h-3 bg-black rounded-full" />
              <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-primary rounded-[2rem] p-3 flex flex-col justify-between pt-8 text-white">
                <div>
                  <div className="text-[7px] uppercase tracking-wider opacity-60 font-mono">Mobile App</div>
                  <div className="text-xs font-heading font-black mt-1">Operational</div>
                </div>
                <div className="w-full h-6 rounded-full bg-white/20 flex items-center justify-center text-[8px] font-bold">
                  Deploy Complete
                </div>
              </div>
            </div>

            {/* Status Badge */}
            <div className="absolute top-8 right-8 p-3 glass rounded-2xl border border-green-500/20 shadow-lg flex items-center gap-2 z-30">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
              <span className="w-2 h-2 rounded-full bg-green-500 absolute" />
              <span className="text-[8px] font-bold text-foreground font-mono">ALL SYSTEMS OK</span>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
