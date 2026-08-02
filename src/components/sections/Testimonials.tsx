"use client";

import React from "react";
import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "KiRa transformed our complex visual platform concept into a highly scalable, polished digital application. Their engineering craftsmanship and UX design decisions were top-tier.",
    initials: "JS",
    author: "Jane Smith",
    role: "VP of Product",
    company: "Stripe Flow Co.",
  },
  {
    quote: "Working with KiRa was incredibly smooth. They understand real software development constraints and build clean code structures. Our application launch went off without a hitch.",
    initials: "MH",
    author: "Marc Harris",
    role: "Founder & CEO",
    company: "Vercel Analytics Studio",
  },
  {
    quote: "The responsive mobile UI and automation workflow engine they built for our team is highly intuitive. They have become our go-to engineering partners for new digital ventures.",
    initials: "AL",
    author: "Alex Lee",
    role: "Technical Lead",
    company: "Linear Utilities Inc.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-background py-32 px-6 overflow-hidden">
      <div className="container mx-auto max-w-7xl">
        
        {/* Title */}
        <div className="mb-24 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary font-mono bg-primary/5 px-3 py-1 rounded-full w-fit">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-6xl font-heading font-black tracking-tight text-foreground mt-4 mb-6">
            Trusted By Technical Teams
          </h2>
          <p className="text-lg text-muted max-w-xl mx-auto leading-relaxed">
            Don&apos;t take our word for it. Here is what leading founders, startups, and companies say about partnering with KiRa.
          </p>
        </div>

        {/* Testimonial Glass Windows Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="p-8 glass rounded-[2.5rem] border border-foreground/5 shadow-lg flex flex-col justify-between min-h-[320px] bg-white/60 relative overflow-hidden"
            >
              <div className="text-foreground/80 text-lg leading-relaxed italic mb-8 font-sans">
                &ldquo;{t.quote}&rdquo;
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-foreground/5">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm font-heading font-bold shadow-inner">
                  {t.initials}
                </div>
                <div>
                  <h4 className="text-sm font-heading font-black text-foreground">{t.author}</h4>
                  <p className="text-xs text-muted mt-0.5">{t.role}, <span className="font-semibold text-foreground/80">{t.company}</span></p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
