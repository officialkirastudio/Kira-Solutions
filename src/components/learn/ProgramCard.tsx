"use client";

import { motion } from "framer-motion";
import { ArrowRight, Clock, MonitorPlay, Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

interface ProgramCardProps {
  title: string;
  description: string;
  level: string;
  duration?: string;
  mode?: string;
  href?: string;
  delay?: number;
}

export function ProgramCard({ 
  title, 
  description, 
  level, 
  duration = "8 Weeks", 
  mode = "Online / Project-based", 
  href = "#",
  delay = 0
}: ProgramCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5 }}
      className="group relative flex flex-col justify-between bg-white/50 backdrop-blur-xl border border-foreground/5 rounded-3xl p-8 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 overflow-hidden"
    >
      {/* Background Gradient Effect on Hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider">
            <Sparkles size={12} />
            {level}
          </span>
        </div>

        <h3 className="text-2xl font-heading font-bold mb-3 text-foreground group-hover:text-primary transition-colors duration-300">
          {title}
        </h3>
        
        <p className="text-foreground/70 mb-8 leading-relaxed">
          {description}
        </p>
      </div>

      <div className="relative z-10 flex flex-col gap-6 mt-auto">
        <div className="flex flex-wrap items-center gap-4 text-sm text-foreground/60 font-medium">
          <div className="flex items-center gap-1.5">
            <Clock size={16} className="text-foreground/40" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MonitorPlay size={16} className="text-foreground/40" />
            <span>{mode}</span>
          </div>
        </div>

        <Link href={href} className="mt-2" onClick={(e: React.MouseEvent) => {
          if (href === "#") e.preventDefault();
        }}>
          <Button variant="outline" className="w-full justify-between group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300">
            View Program
            <ArrowRight size={16} className="opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}
