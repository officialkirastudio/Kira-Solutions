"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Terminal, GitBranch, Code2 } from "lucide-react";

export function LearnHero() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[90svh] flex items-center bg-background px-4 sm:px-6 pt-24 pb-12 overflow-hidden">
      {/* Decorative Warm Backlight */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-primary/10 to-indigo-500/10 blur-[120px] pointer-events-none" />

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
              Technology Education
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-black tracking-tight text-foreground leading-[1.05] max-w-xl mx-auto lg:mx-0">
              Learn. Build. Get <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-500">Industry Ready.</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-base sm:text-lg text-muted max-w-lg leading-relaxed font-sans mx-auto lg:mx-0"
          >
            Practical technology programs designed to help students learn modern tools, build real projects, and develop industry-ready skills.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-3 pt-4 w-full lg:w-auto justify-center lg:justify-start"
          >
            <Button variant="primary" className="w-full lg:w-auto rounded-full shadow-lg shadow-primary/20" onClick={() => scrollToSection("courses")}>
              Explore Programs
            </Button>
            <Button variant="outline" className="w-full lg:w-auto rounded-full" onClick={() => scrollToSection("internships")}>
              Explore Internships
            </Button>
          </motion.div>
        </div>

        {/* Right Side: Code Editor Mockup */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-[320px] sm:w-[420px] md:w-[500px] h-[300px] sm:h-[350px] md:h-[400px] flex items-center justify-center"
          >
            {/* Editor Window */}
            <div className="absolute top-0 left-0 w-full h-[90%] bg-zinc-950 border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden z-10">
              
              {/* Editor Header */}
              <div className="h-10 bg-zinc-900 border-b border-white/10 flex items-center px-4 gap-4">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="flex items-center gap-2 text-zinc-400 text-xs font-mono ml-4 bg-zinc-950 px-3 py-1 rounded-md border border-white/5">
                  <Code2 size={12} />
                  <span>app/page.tsx</span>
                </div>
              </div>

              {/* Editor Body */}
              <div className="flex-1 p-5 font-mono text-[10px] sm:text-xs leading-relaxed overflow-hidden relative">
                <div className="text-zinc-500 select-none absolute left-0 top-0 h-full w-8 bg-zinc-950/50 flex flex-col items-end pr-2 pt-5 border-r border-white/5">
                  {[1,2,3,4,5,6,7,8,9,10].map(n => <div key={n}>{n}</div>)}
                </div>
                <div className="pl-6 text-zinc-300">
                  <div className="flex"><span className="text-pink-400 mr-2">import</span><span>{"{ useState }"}</span><span className="text-pink-400 mx-2">from</span><span className="text-green-300">&quot;react&quot;</span><span className="text-zinc-500">;</span></div>
                  <div className="h-4" />
                  <div className="flex"><span className="text-pink-400 mr-2">export default function</span><span className="text-blue-300">App</span><span>() {"{"}</span></div>
                  <div className="flex pl-4"><span className="text-pink-400 mr-2">const</span><span>[status, setStatus] =</span><span className="text-blue-300 ml-2">useState</span><span>(</span><span className="text-green-300">&quot;learning&quot;</span><span>)</span><span className="text-zinc-500">;</span></div>
                  <div className="h-4" />
                  <div className="flex pl-4"><span className="text-pink-400 mr-2">return</span><span>(</span></div>
                  <div className="flex pl-8"><span className="text-zinc-400">{"<"}</span><span className="text-blue-400">main</span><span className="text-zinc-400">{">"}</span></div>
                  <div className="flex pl-12"><span className="text-zinc-400">{"<"}</span><span className="text-blue-400">Header</span><span className="text-zinc-400"> {">"}</span></div>
                  <div className="flex pl-16">Building the Future</div>
                  <div className="flex pl-12"><span className="text-zinc-400">{"</"}</span><span className="text-blue-400">Header</span><span className="text-zinc-400">{">"}</span></div>
                  <div className="flex pl-8"><span className="text-zinc-400">{"</"}</span><span className="text-blue-400">main</span><span className="text-zinc-400">{">"}</span></div>
                  <div className="flex pl-4"><span>);</span></div>
                  <div className="flex"><span>{"}"}</span></div>
                </div>

                {/* Animated Typing Cursor */}
                <motion.div 
                  animate={{ opacity: [1, 0, 1] }} 
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="absolute left-[38%] top-[165px] sm:top-[195px] w-1.5 h-3.5 bg-blue-400"
                />
              </div>

            </div>

            {/* Floating Terminal Widget */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-4 sm:-bottom-8 -right-4 sm:-right-8 w-48 sm:w-64 glass border border-white/20 rounded-xl p-3 shadow-2xl z-20"
            >
              <div className="flex items-center gap-2 mb-2 text-zinc-800 dark:text-zinc-300">
                <Terminal size={14} />
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider">Terminal</span>
              </div>
              <div className="font-mono text-[9px] sm:text-[10px] text-green-600 dark:text-green-400">
                <div className="flex"><span className="text-zinc-500 mr-2">$</span><span>npm run build</span></div>
                <div className="text-zinc-500 mt-1">Compiling...</div>
                <div className="mt-1">✓ Compiled successfully</div>
                <div className="text-primary mt-1 font-bold">Ready for deployment</div>
              </div>
            </motion.div>

            {/* Floating Branch Widget */}
            <motion.div 
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-12 -left-6 sm:-left-12 glass border border-white/20 rounded-full px-4 py-2 shadow-xl z-20 flex items-center gap-2"
            >
              <GitBranch size={14} className="text-primary" />
              <span className="text-xs font-mono font-semibold text-foreground">feat/industry-ready</span>
            </motion.div>

          </motion.div>
        </div>

      </div>
    </section>
  );
}
