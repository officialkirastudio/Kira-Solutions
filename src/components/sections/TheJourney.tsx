"use client";

import React, { useRef, useLayoutEffect, useState, useEffect } from "react";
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
    num: "01",
  },
  {
    title: "Product Design",
    text: "Ideas become intuitive user experiences.",
    num: "02",
  },
  {
    title: "Engineering",
    text: "Engineering software with precision and scalability.",
    num: "03",
  },
  {
    title: "Testing",
    text: "Every detail is refined before launch.",
    num: "04",
  },
  {
    title: "Deployment",
    text: "Launching products with confidence.",
    num: "05",
  },
  {
    title: "Growth",
    text: "Helping products grow beyond launch.",
    num: "06",
  },
];

// Desktop: pinned scroll animation
function DesktopJourney() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: triggerRef.current,
        start: "top top",
        end: "+=600%",
        pin: containerRef.current,
        pinSpacing: true,
        anticipatePin: 1,
      });

      textRefs.current.forEach((textRef, i) => {
        if (!textRef) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: triggerRef.current,
            start: () => `top+=${i * window.innerHeight} top`,
            end: () => `top+=${(i + 1) * window.innerHeight} top`,
            scrub: true,
          },
        });

        if (i === 0) {
          gsap.set(textRef, { opacity: 1, y: 0 });
          tl.to(textRef, { opacity: 0, y: -50, ease: "power2.in" });
        } else {
          tl.fromTo(
            textRef,
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, ease: "power2.out" }
          )
            .to(textRef, { opacity: 1 })
            .to(textRef, { opacity: 0, y: -50, ease: "power2.in" });
        }
      });
    }, triggerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={triggerRef} className="w-full">
      <div
        ref={containerRef}
        className="relative h-[80vh] w-full overflow-hidden flex items-center bg-card rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-foreground/5 mx-auto max-w-[95%]"
      >
        {/* Left Side - Visuals */}
        <div className="w-1/2 h-full flex items-center justify-center relative z-10">
          <JourneyVisuals scrollContainer={triggerRef} />
        </div>

        {/* Right Side - Text */}
        <div className="w-1/2 h-full relative z-20 flex items-center pr-16">
          {stages.map((stage, index) => (
            <div
              key={stage.title}
              ref={(el) => {
                textRefs.current[index] = el;
              }}
              className="absolute inset-y-0 right-16 flex flex-col justify-center opacity-0 w-[400px]"
            >
              <h3 className="text-sm font-medium tracking-widest text-primary uppercase mb-4">
                Scene {stage.num}
              </h3>
              <h4 className="text-5xl font-heading font-bold text-foreground mb-6">
                {stage.title}
              </h4>
              <p className="text-xl text-muted leading-relaxed">{stage.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Mobile: simple stacked card list — no GSAP scroll pinning
function MobileJourney() {
  return (
    <div className="w-full space-y-4 px-4">
      {stages.map((stage) => (
        <div
          key={stage.title}
          className="w-full bg-card border border-foreground/5 rounded-2xl p-6 shadow-sm flex items-start gap-4"
        >
          <span className="text-3xl font-heading font-black text-primary/20 leading-none mt-1 flex-shrink-0">
            {stage.num}
          </span>
          <div>
            <h3 className="text-lg font-heading font-bold text-foreground mb-1">
              {stage.title}
            </h3>
            <p className="text-sm text-muted leading-relaxed">{stage.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function TheJourney() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <section id="journey" className="bg-background pt-24 pb-16">
      <div className="container mx-auto px-6 mb-12 text-center">
        <h2 className="text-sm font-medium tracking-widest text-primary uppercase mb-4">
          From Vision to Reality
        </h2>
        <p className="text-2xl md:text-5xl font-heading font-medium text-foreground max-w-3xl mx-auto leading-tight">
          Every successful digital product follows a carefully engineered
          journey.
        </p>
      </div>

      {isMobile ? <MobileJourney /> : <DesktopJourney />}
    </section>
  );
}
