"use client";

import React from "react";
import { motion } from "framer-motion";
import { BadgeCheck, ShieldCheck, Search } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function CertificateShowcase() {
  return (
    <section className="py-24 relative overflow-hidden bg-background">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Left Side: Certificate Visual */}
          <div className="w-full lg:w-1/2 order-2 lg:order-1 relative perspective-1000">
            <motion.div
              initial={{ opacity: 0, rotateY: 20, rotateX: 10, scale: 0.9 }}
              whileInView={{ opacity: 1, rotateY: 0, rotateX: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full aspect-[1.4/1] bg-white rounded-xl shadow-2xl border border-foreground/5 overflow-hidden flex flex-col p-6 sm:p-10"
              style={{
                transformStyle: "preserve-3d"
              }}
            >
              {/* Premium Certificate Border Elements */}
              <div className="absolute top-4 left-4 right-4 bottom-4 border-[2px] border-primary/20 rounded-lg pointer-events-none" />
              <div className="absolute top-5 left-5 right-5 bottom-5 border border-primary/10 rounded-md pointer-events-none" />

              {/* Watermark */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]">
                <ShieldCheck size={300} />
              </div>

              {/* Header */}
              <div className="flex justify-between items-start mb-10 z-10">
                <div className="font-heading font-black text-2xl tracking-tighter">
                  KiRa<span className="text-primary">.</span>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-mono text-muted uppercase tracking-widest">Certificate ID</div>
                  <div className="text-xs font-mono font-semibold">KR-2026-8942</div>
                </div>
              </div>

              {/* Body */}
              <div className="flex-1 flex flex-col items-center justify-center text-center z-10 mb-10">
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-muted mb-4">
                  Certificate of Completion
                </p>
                <h3 className="text-3xl sm:text-4xl font-serif text-foreground mb-4">
                  Jane Doe
                </h3>
                <p className="text-sm text-muted max-w-sm">
                  Has successfully completed the <span className="font-semibold text-foreground">Full Stack Development Internship</span> and demonstrated proficiency in modern web engineering.
                </p>
              </div>

              {/* Footer */}
              <div className="flex justify-between items-end z-10 mt-auto">
                <div>
                  <div className="w-32 h-[1px] bg-foreground/20 mb-2" />
                  <div className="text-[10px] uppercase tracking-wider text-muted font-mono">Date of Issue</div>
                  <div className="text-xs font-semibold">August 26, 2026</div>
                </div>
                
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-200 to-amber-500 shadow-lg shadow-amber-500/20 flex items-center justify-center text-white border-4 border-white">
                  <BadgeCheck size={28} />
                </div>
              </div>

            </motion.div>

            {/* Decorative blurs */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-primary/20 blur-[100px] -z-10 pointer-events-none" />
          </div>

          {/* Right Side: Content */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2 flex flex-col justify-center">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-semibold uppercase tracking-widest text-primary font-mono inline-flex items-center gap-2 mb-4"
            >
              <ShieldCheck size={16} />
              Industry Recognized
            </motion.span>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-heading font-black tracking-tight mb-6"
            >
              Verify Your Skills.
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-muted leading-relaxed mb-8"
            >
              Every KiRa program concludes with a verifiable digital certificate. Our certificates are a testament to the practical, production-ready code you&apos;ve written and the complex problems you&apos;ve solved.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-white/50 backdrop-blur-sm border border-foreground/5 rounded-2xl p-6 shadow-sm mb-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Search size={18} />
                </div>
                <div>
                  <h4 className="font-bold">Certificate Verification</h4>
                  <p className="text-sm text-muted">Employers can instantly verify your credentials.</p>
                </div>
              </div>
              
              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="Enter Certificate ID (e.g., KR-2026-8942)" 
                  className="flex-1 bg-white border border-foreground/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                  disabled
                />
                <Button variant="primary" className="shadow-sm">Verify</Button>
              </div>
              <p className="text-[10px] text-muted mt-3 font-mono">* This verification system is currently in preview mode.</p>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
