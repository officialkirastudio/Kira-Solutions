"use client";

import React, { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { JourneyVisuals } from "@/components/animations/JourneyVisuals";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const stages = [
  {
    title: "Discovery",
    text: "Every great product begins with understanding the problem.",
  },
  {
    title: "Product Design",
    text: "Ideas become intuitive user experiences.",
  },
  {
    title: "Engineering",
    text: "Engineering software with precision and scalability.",
  },
  {
    title: "Testing",
    text: "Every detail is refined before launch.",
  },
  {
    title: "Deployment",
    text: "Launching products with confidence.",
  },
  {
    title: "Growth",
    text: "Helping products grow beyond launch.",
  },
];

export function TheJourney() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Pin the container using the trigger wrapper as trigger
      ScrollTrigger.create({
        trigger: triggerRef.current,
        start: "top top",
        end: "+=600%", // 6 stages, 100% viewport height each
        pin: containerRef.current,
        pinSpacing: true,
        anticipatePin: 1,
      });

      // Animate each text block relative to triggerRef scroll
      textRefs.current.forEach((textRef, i) => {
        if (!textRef) return;
        
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: triggerRef.current,
            start: () => `top+=${i * window.innerHeight} top`,
            end: () => `top+=${(i + 1) * window.innerHeight} top`,
            scrub: true,
          }
        });

        // First scene starts visible, others fade in
        if (i === 0) {
          gsap.set(textRef, { opacity: 1, y: 0 });
          tl.to(textRef, { opacity: 0, y: -50, ease: "power2.in" });
        } else {
          tl.fromTo(
            textRef,
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, ease: "power2.out" }
          )
          .to(textRef, { opacity: 1 }) // Hold
          .to(textRef, { opacity: 0, y: -50, ease: "power2.in" });
        }
      });
    }, triggerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="journey" className="bg-background pt-32 pb-16">
      <div className="container mx-auto px-6 mb-16 text-center">
        <h2 className="text-sm font-medium tracking-widest text-primary uppercase mb-4">From Vision to Reality</h2>
        <p className="text-3xl md:text-5xl font-heading font-medium text-foreground max-w-3xl mx-auto leading-tight">
          Every successful digital product follows a carefully engineered journey.
        </p>
      </div>

      <div ref={triggerRef} className="w-full">
        <div ref={containerRef} className="relative h-[80vh] w-full overflow-hidden flex items-center bg-card rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-foreground/5 mx-auto max-w-[95%]">
          
          {/* Left Side - Visuals */}
          <div className="w-1/2 h-full flex items-center justify-center relative z-10">
             <JourneyVisuals scrollContainer={triggerRef} />
          </div>

          {/* Right Side - Text Stages */}
          <div className="w-1/2 h-full relative z-20 flex items-center pr-16">
            {stages.map((stage, index) => (
              <div
                key={stage.title}
                ref={(el) => {
                  textRefs.current[index] = el;
                }}
                className="absolute inset-y-0 right-16 flex flex-col justify-center opacity-0 w-[400px]"
              >
                <h3 className="text-sm font-medium tracking-widest text-primary uppercase mb-4">Scene 0{index + 1}</h3>
                <h4 className="text-5xl font-heading font-bold text-foreground mb-6">{stage.title}</h4>
                <p className="text-xl text-muted leading-relaxed">
                  {stage.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
