"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MousePointerClick, BookOpen, Code2, CheckCircle2, Award } from "lucide-react";

const steps = [
  {
    id: "01",
    title: "Choose a Program",
    description: "Select from our curated list of practical courses or apply for an industry internship.",
    icon: MousePointerClick,
  },
  {
    id: "02",
    title: "Learn & Practice",
    description: "Engage with modern tools, frameworks, and workflows through interactive sessions.",
    icon: BookOpen,
  },
  {
    id: "03",
    title: "Build Projects",
    description: "Apply your knowledge by building real-world, production-ready applications.",
    icon: Code2,
  },
  {
    id: "04",
    title: "Complete Milestones",
    description: "Achieve practical milestones that demonstrate your competence and problem-solving skills.",
    icon: CheckCircle2,
  },
  {
    id: "05",
    title: "Receive Certificate",
    description: "Earn an industry-recognized, verifiable certificate to showcase on your portfolio.",
    icon: Award,
  },
];

export function LearningProcess() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="py-24 relative bg-foreground/[0.02] overflow-hidden" ref={containerRef}>
      <div className="container mx-auto max-w-4xl px-4 sm:px-6">
        
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold uppercase tracking-widest text-primary font-mono"
          >
            How It Works
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-heading font-black tracking-tight mt-4"
          >
            Your Journey to Mastery
          </motion.h2>
        </div>

        <div className="relative">
          {/* Animated Connecting Line */}
          <div className="absolute left-8 sm:left-1/2 top-0 bottom-0 w-[2px] bg-foreground/10 -translate-x-1/2 rounded-full overflow-hidden">
            <motion.div 
              className="absolute top-0 left-0 right-0 w-full bg-gradient-to-b from-primary via-indigo-500 to-primary"
              style={{ height: lineHeight, transformOrigin: "top" }}
            />
          </div>

          <div className="space-y-16">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              
              return (
                <div key={step.id} className="relative flex items-center justify-between group">
                  
                  {/* Left Content (hidden on mobile, alternate on desktop) */}
                  <div className={`hidden sm:flex w-[calc(50%-3rem)] ${isEven ? "justify-end text-right" : "justify-start order-3"}`}>
                    <motion.div 
                      initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6 }}
                      className="bg-white/50 backdrop-blur-xl border border-foreground/5 p-6 rounded-3xl shadow-sm hover:shadow-lg transition-all duration-300 w-full max-w-sm"
                    >
                      <h3 className="text-xl font-heading font-bold mb-2 group-hover:text-primary transition-colors">{step.title}</h3>
                      <p className="text-muted leading-relaxed text-sm">{step.description}</p>
                    </motion.div>
                  </div>

                  {/* Center Node */}
                  <div className="absolute left-8 sm:left-1/2 -translate-x-1/2 flex items-center justify-center z-10 sm:order-2">
                    <motion.div 
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="w-16 h-16 rounded-full bg-background border-4 border-foreground/5 flex items-center justify-center shadow-lg relative"
                    >
                      {/* Pulse effect */}
                      <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping opacity-0 group-hover:opacity-100 transition-opacity" />
                      
                      <div className="w-full h-full rounded-full bg-gradient-to-br from-primary/10 to-transparent flex items-center justify-center text-primary z-10">
                        <step.icon size={24} />
                      </div>
                    </motion.div>
                  </div>

                  {/* Mobile Content & Desktop Alternate Content */}
                  <div className={`w-full pl-24 sm:pl-0 sm:w-[calc(50%-3rem)] ${isEven ? "sm:order-3 sm:text-left" : "sm:text-right"}`}>
                    <motion.div 
                      initial={{ opacity: 0, x: 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6 }}
                      className={`bg-white/50 backdrop-blur-xl border border-foreground/5 p-6 rounded-3xl shadow-sm hover:shadow-lg transition-all duration-300 w-full max-w-sm ${isEven ? "sm:hidden block" : "hidden sm:block"}`}
                    >
                      <h3 className="text-xl font-heading font-bold mb-2 group-hover:text-primary transition-colors">{step.title}</h3>
                      <p className="text-muted leading-relaxed text-sm">{step.description}</p>
                    </motion.div>

                    {/* Step ID Number (Large fading text) */}
                    <motion.div 
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 0.05 }}
                      viewport={{ once: true }}
                      className={`hidden sm:block absolute top-1/2 -translate-y-1/2 font-heading font-black text-8xl text-foreground pointer-events-none select-none ${isEven ? "left-[calc(50%+4rem)]" : "right-[calc(50%+4rem)]"}`}
                    >
                      {step.id}
                    </motion.div>
                  </div>
                  
                  {/* Mobile step number */}
                  <div className="absolute left-8 sm:hidden -translate-x-1/2 -top-4 text-4xl font-black font-heading text-foreground/5 z-0 select-none">
                    {step.id}
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
