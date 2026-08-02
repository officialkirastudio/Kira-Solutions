"use client";

import React, { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ProductShowcase } from "@/components/animations/ProductShowcase";
import { Button } from "@/components/ui/Button";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const products = [
  {
    id: "web-apps",
    title: "Web Applications",
    description: "Scalable web applications designed for performance and exceptional user experience.",
    cta: "Explore Projects",
  },
  {
    id: "mobile-apps",
    title: "Mobile Applications",
    description: "Native-like mobile experiences built for Android and iOS.",
    cta: "Explore Projects",
  },
  {
    id: "ai-solutions",
    title: "AI Solutions",
    description: "AI-powered products that automate workflows and generate intelligent insights.",
    cta: "Explore Projects",
  },
  {
    id: "automation",
    title: "Automation",
    description: "Reduce repetitive work through intelligent automation.",
    cta: "Explore Projects",
  },
  {
    id: "ui-ux",
    title: "UI/UX Design",
    description: "Interfaces designed to be intuitive, elegant, and memorable.",
    cta: "Explore Projects",
  },
  {
    id: "cloud-backend",
    title: "Cloud & Backend",
    description: "Reliable infrastructure engineered for scalability and security.",
    cta: "Explore Projects",
  },
];

export function WhatWeBuild() {
  const panelRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const panel = panelRef.current;
      if (!track || !panel) return;

      // Total horizontal distance = full track width minus one viewport
      const totalWidth = track.scrollWidth - window.innerWidth;

      gsap.to(track, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: panel,
          start: "top top",
          end: () => `+=${totalWidth}`,
          scrub: 1,
          pin: true,
          pinSpacing: true,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Title — sits above the pinned panel and scrolls away normally */}
      <section id="what-we-build" className="bg-background px-6 py-32 text-center">
        <h2 className="text-sm font-medium tracking-widest text-primary uppercase mb-4">
          What We Build
        </h2>
        <p className="text-3xl md:text-5xl font-heading font-medium text-foreground max-w-2xl mx-auto leading-tight">
          We create digital products that solve real problems for students, startups, and businesses.
        </p>
      </section>

      {/* Pinned full-screen horizontal showroom */}
      <div ref={panelRef} className="relative h-screen w-full overflow-hidden bg-card">
        {/* Thin accent progress indicator */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-foreground/5 z-20" />

        {/* Horizontally moving track — width = numProducts × 100vw */}
        <div
          ref={trackRef}
          className="flex h-full"
          style={{ width: `${products.length * 100}vw` }}
        >
          {products.map((product, index) => (
            <div
              key={product.id}
              className="flex-shrink-0 flex h-full items-center justify-between px-16 md:px-28 gap-16"
              style={{ width: "100vw" }}
            >
              {/* Left — product visual */}
              <div className="w-1/2 h-full flex items-center justify-center">
                <ProductShowcase id={product.id} />
              </div>

              {/* Right — text */}
              <div className="w-1/2 flex flex-col justify-center max-w-md">
                <span className="text-xs uppercase font-mono tracking-widest text-primary mb-4">
                  {String(index + 1).padStart(2, "0")} / {String(products.length).padStart(2, "0")}
                </span>
                <h3 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6 leading-tight">
                  {product.title}
                </h3>
                <p className="text-lg text-muted leading-relaxed mb-10">
                  {product.description}
                </p>
                <Button
                  variant="outline"
                  className="w-fit rounded-full px-8 hover:bg-primary hover:text-white hover:border-primary transition-all duration-300"
                >
                  {product.cta}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
