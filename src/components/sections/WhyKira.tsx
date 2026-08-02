"use client";

import React from "react";
import { motion } from "framer-motion";

const blocks = [
  {
    num: "01",
    title: "Craftsmanship",
    description: "Every pixel is hand-polished, and every element is custom designed. We prioritize pristine quality and clean interactions to build interfaces that leave a lasting impression.",
  },
  {
    num: "02",
    title: "Engineering",
    description: "We architecture secure, robust, and highly scalable backends using industry-leading modern stacks. Our code is optimized for performance, loading times, and longevity.",
  },
  {
    num: "03",
    title: "User Experience",
    description: "Interfaces should be intuitive. We design applications that reduce user friction, turning complex technical actions into delightful and simple interactions.",
  },
  {
    num: "04",
    title: "Long-Term Partnership",
    description: "We don&apos;t launch and leave. We continue monitoring, refining, scaling, and optimizing your digital product long after deployment, serving as your strategic technical partner.",
  },
];

export function WhyKira() {
  return (
    <section id="why-kira" className="bg-background py-32 px-6 overflow-hidden">
      <div className="container mx-auto max-w-7xl">
        
        {/* Title */}
        <div className="mb-24 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary font-mono bg-primary/5 px-3 py-1 rounded-full w-fit">
            Why KiRa
          </span>
          <h2 className="text-4xl md:text-6xl font-heading font-black tracking-tight text-foreground mt-4 mb-6">
            Engineered For Excellence
          </h2>
          <p className="text-lg text-muted max-w-xl mx-auto leading-relaxed">
            We partner with ambitious clients to build exceptional digital experiences. Here is how we make it happen.
          </p>
        </div>

        {/* 4 Large content blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blocks.map((block) => (
            <motion.div
              key={block.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="p-10 bg-white border border-foreground/5 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.02)] transition-all duration-300 flex flex-col justify-between min-h-[300px] hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)]"
            >
              <div className="flex justify-between items-center mb-10">
                <span className="text-4xl font-heading font-black text-primary/20">{block.num}</span>
                <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                </div>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-heading font-black text-foreground mb-4">
                  {block.title}
                </h3>
                <p className="text-base text-muted leading-relaxed">
                  {block.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
