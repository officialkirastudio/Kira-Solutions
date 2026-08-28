"use client";

import React from "react";
import { motion } from "framer-motion";
import { ProgramCard } from "./ProgramCard";

const courses = [
  {
    title: "Git & GitHub Masterclass",
    description: "Learn version control, branching strategies, and collaboration workflows essential for modern software teams.",
    level: "Beginner",
  },
  {
    title: "Vibe Coding",
    description: "Discover how to rapidly prototype and build applications using AI-assisted coding and modern developer tools.",
    level: "All Levels",
  },
  {
    title: "Web Development Bootcamp",
    description: "A comprehensive journey through modern web technologies, from semantic HTML to React and Next.js.",
    level: "Beginner to Intermediate",
  },
  {
    title: "AI Tools & LLM Development",
    description: "Understand the landscape of Generative AI, learn how to integrate LLMs via APIs, and build smart applications.",
    level: "Intermediate",
  },
  {
    title: "Prompt Engineering",
    description: "Master the art of communicating with AI. Learn advanced prompting techniques for code generation and logic solving.",
    level: "All Levels",
  },
  {
    title: "UI/UX Fundamentals",
    description: "Learn the core principles of visual design, user experience psychology, and how to create stunning digital interfaces.",
    level: "Beginner",
  }
];

export function CourseSection() {
  return (
    <section id="courses" className="py-24 relative overflow-hidden bg-foreground/[0.02]">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold uppercase tracking-widest text-primary font-mono"
          >
            Skill-Building Programs
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-heading font-black tracking-tight mt-4 mb-6"
          >
            Practical Technology Courses
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted leading-relaxed"
          >
            Focused, intensive courses designed to quickly upskill you in specific, high-demand areas of software engineering and design.
          </motion.p>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {courses.map((course, index) => (
            <ProgramCard 
              key={course.title}
              title={course.title}
              description={course.description}
              level={course.level}
              duration="4-8 Weeks"
              mode="Online / Interactive"
              delay={index * 0.1}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
