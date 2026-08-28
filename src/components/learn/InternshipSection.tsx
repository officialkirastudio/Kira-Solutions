"use client";

import React from "react";
import { motion } from "framer-motion";
import { ProgramCard } from "./ProgramCard";
import { BookOpen, Hammer, Users, Rocket, Award, ArrowRight } from "lucide-react";

const internships = [
  {
    title: "Web Development",
    description: "Build responsive, accessible, and performant web applications using modern HTML, CSS, and JavaScript frameworks.",
    level: "Beginner to Intermediate",
  },
  {
    title: "Full Stack Development",
    description: "Master the entire stack from database design to API development and interactive frontend interfaces.",
    level: "Intermediate",
  },
  {
    title: "AI / ML Development",
    description: "Learn to integrate LLMs, build AI-powered features, and deploy machine learning models in production.",
    level: "Intermediate to Advanced",
  },
  {
    title: "UI/UX Design",
    description: "Design intuitive and beautiful digital products with a focus on user research, wireframing, and high-fidelity prototyping.",
    level: "Beginner to Intermediate",
  },
  {
    title: "Mobile App Development",
    description: "Create native and cross-platform mobile applications that deliver smooth, engaging user experiences.",
    level: "Intermediate",
  }
];

const progressionSteps = [
  { icon: BookOpen, label: "Learn" },
  { icon: Hammer, label: "Build" },
  { icon: Users, label: "Collaborate" },
  { icon: Rocket, label: "Deploy" },
  { icon: Award, label: "Certificate" }
];

export function InternshipSection() {
  return (
    <section id="internships" className="py-24 relative overflow-hidden bg-background">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold uppercase tracking-widest text-primary font-mono"
          >
            Project-Oriented
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-heading font-black tracking-tight mt-4 mb-6"
          >
            Industry Internships
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted leading-relaxed"
          >
            Learn by building. Our internships are designed to give you practical exposure to modern tools and workflows used by top engineering teams.
          </motion.p>
        </div>

        {/* Visual Progression */}
        <div className="mb-24 py-12 px-6 sm:px-12 bg-white/30 backdrop-blur-md rounded-3xl border border-foreground/5 shadow-sm">
          <h3 className="text-center font-heading font-bold text-xl mb-12">The KiRa Internship Experience</h3>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-primary/10 via-primary/30 to-primary/10 -translate-y-1/2 z-0" />
            
            {progressionSteps.map((step, index) => (
              <React.Fragment key={step.label}>
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="relative z-10 flex flex-col items-center gap-4 bg-white/80 w-32 py-6 rounded-2xl shadow-md border border-foreground/5 group hover:border-primary/20 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <step.icon size={24} />
                  </div>
                  <span className="font-semibold text-sm">{step.label}</span>
                </motion.div>

                {/* Mobile connecting arrow */}
                {index < progressionSteps.length - 1 && (
                  <div className="md:hidden text-primary/30">
                    <ArrowRight size={24} className="rotate-90" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {internships.map((program, index) => (
            <ProgramCard 
              key={program.title}
              title={program.title}
              description={program.description}
              level={program.level}
              duration="3-6 Months"
              mode="Project-based / Remote"
              delay={index * 0.1}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
