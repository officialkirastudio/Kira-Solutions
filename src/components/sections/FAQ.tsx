"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What is your typical project timeline?",
    answer: "Most digital product builds range between 6 to 12 weeks. Timeline variables include UI/UX design complexity, custom third-party integrations, and API engineering requirements. We agree on precise timelines before starting.",
    category: "Timeline",
  },
  {
    question: "How do you structure product pricing?",
    answer: "We structure pricing on a value-based fixed scope per product phase. Scope changes or continuous growth engineering are handled through a flexible monthly retainer or clear fixed scope revisions.",
    category: "Pricing",
  },
  {
    question: "Which technologies do you build with?",
    answer: "We specialize in modern, performant stacks. For frontends, we use Next.js, React, Tailwind CSS, TypeScript, GSAP, and Framer Motion. For backends and APIs, we engineer scalable systems using Go, Node.js, PostgreSQL, AWS, and serverless clusters.",
    category: "Technologies",
  },
  {
    question: "Do you offer post-launch support and growth development?",
    answer: "Yes. We treat every product launch as the beginning of a growth cycle. We offer continuous support, server monitoring, database maintenance, speed optimizations, and additional feature rollouts long after launch.",
    category: "Support",
  },
  {
    question: "What does your product development process look like?",
    answer: "We follow a 6-scene journey: Discovery, Product Design, Engineering, Testing, Deployment, and Growth. You receive full transparent updates and code checkins throughout every single phase.",
    category: "Process",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="bg-background py-32 px-6 overflow-hidden">
      <div className="container mx-auto max-w-4xl">
        
        {/* Title */}
        <div className="mb-20 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary font-mono bg-primary/5 px-3 py-1 rounded-full w-fit">
            FAQ
          </span>
          <h2 className="text-4xl md:text-6xl font-heading font-black tracking-tight text-foreground mt-4 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted max-w-xl mx-auto leading-relaxed">
            Everything you need to know about our product engineering process, timelines, technologies, and pricing models.
          </p>
        </div>

        {/* Minimal Accordion Stack */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className="border-b border-foreground/5 pb-4 transition-all duration-300"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between text-left py-4 hover:text-primary transition-colors focus:outline-none"
                >
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[9px] uppercase font-mono tracking-wider text-muted">{faq.category}</span>
                    <h3 className="text-lg md:text-xl font-heading font-bold text-foreground transition-colors">
                      {faq.question}
                    </h3>
                  </div>
                  <div className="p-2 rounded-full hover:bg-foreground/5 transition-colors">
                    {isOpen ? (
                      <Minus size={18} className="text-primary" />
                    ) : (
                      <Plus size={18} className="text-foreground" />
                    )}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="text-base text-muted leading-relaxed pb-4 max-w-2xl font-sans">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
