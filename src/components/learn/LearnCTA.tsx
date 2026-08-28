"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export function LearnCTA() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-24 relative overflow-hidden bg-background">
      {/* Background Gradient & Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-primary/10 via-indigo-500/10 to-primary/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto max-w-4xl px-4 sm:px-6 relative z-10 text-center">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white/40 backdrop-blur-3xl border border-white/20 p-8 sm:p-16 rounded-3xl shadow-xl flex flex-col items-center"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase mb-6">
            Take The Next Step
          </span>
          
          <h2 className="text-3xl sm:text-5xl font-heading font-black tracking-tight text-foreground mb-6 max-w-2xl">
            Start Learning with <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-500">KiRa</span>
          </h2>
          
          <p className="text-lg text-muted mb-10 max-w-xl leading-relaxed">
            Choose a program and start building practical skills today. Our interactive courses and industry-focused internships are designed to accelerate your career.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Button 
              variant="primary" 
              className="px-8 py-6 text-base rounded-full shadow-lg shadow-primary/20 w-full sm:w-auto"
              onClick={() => scrollToSection("courses")}
            >
              Explore Courses
            </Button>
            <Button 
              variant="outline" 
              className="px-8 py-6 text-base rounded-full bg-white/50 w-full sm:w-auto"
              onClick={() => scrollToSection("internships")}
            >
              Apply for Internship
            </Button>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
