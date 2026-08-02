"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

const projects = [
  {
    title: "Linear Native Clients",
    category: "Desktop & Mobile Applications",
    description: "Designed and engineered the ultimate desktop utility client featuring instant performance offline synchronization and native keyboard shortcut bindings.",
    technologies: ["Next.js", "Tauri", "TypeScript", "Rust", "Tailwind CSS"],
    imagePlaceholderBg: "bg-gradient-to-br from-indigo-50 to-primary/10",
  },
  {
    title: "Stripe Flow Platform",
    category: "Automation & Finance",
    description: "Built the official visual automated workflow platform for multi-currency processing, ledger management, and programmatic webhook logic builders.",
    technologies: ["React", "Go", "PostgreSQL", "Tailwind CSS", "gRPC"],
    imagePlaceholderBg: "bg-gradient-to-br from-sky-50 to-secondary/15",
  },
  {
    title: "Vercel Analytics Dashboard",
    category: "Cloud Engineering & AI Solutions",
    description: "Redesigned the serverless deployment visualizer tracking global edge latencies, cold start performance scores, and intelligent load prediction graphs.",
    technologies: ["Next.js", "GraphQL", "Python", "AWS", "PyTorch"],
    imagePlaceholderBg: "bg-gradient-to-br from-zinc-50 to-foreground/5",
  },
];

export function FeaturedWork() {
  return (
    <section id="featured-work" className="bg-background py-32 px-6 overflow-hidden">
      <div className="container mx-auto max-w-7xl">
        
        {/* Title */}
        <div className="mb-24 text-center md:text-left">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary font-mono bg-primary/5 px-3 py-1 rounded-full w-fit">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-6xl font-heading font-black tracking-tight text-foreground mt-4 mb-6">
            Products We&apos;ve Crafted
          </h2>
          <p className="text-lg text-muted max-w-xl leading-relaxed">
            Every product is custom engineered from the ground up, built for long-term scalability and delightful user experiences.
          </p>
        </div>

        {/* Project Layout (Alternating Left/Right) */}
        <div className="space-y-32">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col ${
                  isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                } items-center justify-between gap-16`}
              >
                {/* Visual Placeholder */}
                <div className="w-full lg:w-1/2">
                  <div className={`w-full aspect-[4/3] rounded-3xl ${project.imagePlaceholderBg} border border-foreground/5 p-8 md:p-12 shadow-[0_15px_40px_rgba(0,0,0,0.02)] flex items-center justify-center relative overflow-hidden group`}>
                    {/* Simulated visual layout */}
                    <div className="w-full h-full bg-white rounded-2xl border border-foreground/10 shadow-lg p-6 flex flex-col gap-4 transform group-hover:scale-[1.02] transition-transform duration-500">
                      <div className="flex justify-between items-center pb-2 border-b border-foreground/5">
                        <div className="w-24 h-3 bg-foreground/10 rounded-full" />
                        <div className="flex gap-1.5">
                          <div className="w-2.5 h-2.5 rounded-full bg-foreground/5" />
                          <div className="w-2.5 h-2.5 rounded-full bg-foreground/5" />
                        </div>
                      </div>
                      <div className="flex-1 border-2 border-dashed border-foreground/10 rounded-xl flex items-center justify-center">
                        <span className="text-[11px] uppercase tracking-wider text-muted font-mono">Product Visual Showcase</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content Block */}
                <div className="w-full lg:w-1/2 space-y-6">
                  <span className="text-xs uppercase font-mono tracking-wider text-primary">
                    {project.category}
                  </span>
                  <h3 className="text-3xl md:text-4xl font-heading font-black text-foreground">
                    {project.title}
                  </h3>
                  <p className="text-lg text-muted leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technology Badges */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-white border border-foreground/5 text-muted text-xs font-medium rounded-full shadow-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* CTAs */}
                  <div className="flex gap-4 pt-4">
                    <Button variant="primary" className="rounded-full text-xs">
                      View Project
                    </Button>
                    <Button variant="outline" className="rounded-full text-xs">
                      Case Study
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
