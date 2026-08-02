"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { LayoutDashboard, Smartphone, Database, Cloud, Code, Monitor, Server } from "lucide-react";

export function Intro() {
  const [shouldPlay, setShouldPlay] = useState(true);
  const [isComplete, setIsComplete] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const gridLinesRef = useRef<SVGGElement>(null);
  const logoPathsRef = useRef<SVGGElement>(null);
  const logoFillRef = useRef<SVGGElement>(null);
  const objectsRef = useRef<HTMLDivElement>(null);
  const connectionLinesRef = useRef<SVGSVGElement>(null);
  const browserWindowRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    // Check session storage and prefers-reduced-motion
    const hasPlayed = sessionStorage.getItem("kira-intro-played");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    
    if (hasPlayed || prefersReducedMotion) {
      setShouldPlay(false);
      setIsComplete(true);
      return;
    }
    
    sessionStorage.setItem("kira-intro-played", "true");
  }, []);

  useEffect(() => {
    if (!shouldPlay) return;

    // Helper to get path length safely
    const setDash = (elements: any) => {
      if (!elements) return;
      gsap.utils.toArray(elements).forEach((el: any) => {
        if (el.getTotalLength) {
          const length = el.getTotalLength();
          gsap.set(el, { strokeDasharray: length, strokeDashoffset: length });
        } else {
          // Fallback for lines/circles if getTotalLength is unavailable
          gsap.set(el, { strokeDasharray: 1000, strokeDashoffset: 1000 });
        }
      });
    };

    const timer = setTimeout(() => {
      // Setup initial states
      const gridLines = gridLinesRef.current ? Array.from(gridLinesRef.current.querySelectorAll("path, line, circle")) : [];
      const logoPaths = logoPathsRef.current ? Array.from(logoPathsRef.current.querySelectorAll("path")) : [];
      const connectionLines = connectionLinesRef.current ? Array.from(connectionLinesRef.current.querySelectorAll("path, line")) : [];
      const objects = objectsRef.current ? Array.from(objectsRef.current.children) : [];
      
      setDash(gridLines);
      setDash(logoPaths);
      setDash(connectionLines);
      
      gsap.set(logoFillRef.current, { opacity: 0 });

      let mm = gsap.matchMedia();

      // DESKTOP TIMELINE (unchanged, full 3D)
      mm.add("(min-width: 768px)", () => {
        gsap.set(objects, { opacity: 0, scale: 0.8, z: -100 });
        
        const tl = gsap.timeline({
          onComplete: () => {
            gsap.to(containerRef.current, {
              opacity: 0,
              duration: 0.4,
              ease: "power2.inOut",
              onComplete: () => setIsComplete(true)
            });
          }
        });

        tl.to({}, { duration: 0.5 });
        tl.to(gridLines, { strokeDashoffset: 0, duration: 2, stagger: 0.02, ease: "power2.inOut", opacity: 0.3 }, "+=0");
        tl.to(logoPaths, { strokeDashoffset: 0, duration: 1.5, stagger: 0.1, ease: "power3.inOut" }, "-=0.5");
        tl.to(logoFillRef.current, { opacity: 1, duration: 1, ease: "power2.out" }, "+=0.2");
        tl.to([gridLines, logoPathsRef.current], { opacity: 0.05, duration: 1 }, "<");
        tl.to(objects, { opacity: 1, scale: 1, z: 0, duration: 1.5, stagger: 0.1, ease: "back.out(1.2)" }, "-=0.5");
        
        // Parallax hover simulation via GSAP tween
        tl.to(objects, {
          y: "+=15",
          x: "+=10",
          duration: 3,
          yoyo: true,
          repeat: 1,
          stagger: { each: 0.2, from: "random" },
          ease: "sine.inOut"
        }, "<");

        tl.to(connectionLines, { strokeDashoffset: 0, opacity: 0.4, duration: 1.5, stagger: 0.1, ease: "power2.inOut" }, "-=2.5");
        tl.to(objects, { y: 0, x: 0, scale: 1.1, duration: 1.2, ease: "power3.inOut" }, "+=0.5");
        tl.to(connectionLines, { opacity: 0, duration: 0.8 }, "<");
        tl.to([logoFillRef.current, logoPathsRef.current, gridLinesRef.current], { opacity: 0, scale: 0.9, duration: 1 }, "<");

        if (browserWindowRef.current) {
          const otherObjects = Array.from(objects || []).filter(el => el !== browserWindowRef.current);
          tl.to(otherObjects, { opacity: 0, scale: 0.5, duration: 0.4, ease: "power2.in" }, "+=0.1");
          tl.to(browserWindowRef.current, { scale: 30, opacity: 0, duration: 0.8, ease: "expo.inOut" }, "-=0.2");
        }
      });

      // MOBILE TIMELINE (Optimized, 2D, faster, compressed story)
      mm.add("(max-width: 767px)", () => {
        // Flat 2D for performance, tighter layout
        if (objects.length) gsap.set(objects, { opacity: 0, scale: 0.8, x: 0, y: 0, z: 0 });
        
        const tl = gsap.timeline({
          onComplete: () => {
            gsap.to(containerRef.current, {
              opacity: 0,
              duration: 0.3,
              ease: "power2.inOut",
              onComplete: () => setIsComplete(true)
            });
          }
        });

        // Fast pacing
        tl.to({}, { duration: 0.2 });
        tl.to(gridLines, { strokeDashoffset: 0, duration: 1.2, stagger: 0.01, ease: "power1.inOut", opacity: 0.2 }, "+=0");
        tl.to(logoPaths, { strokeDashoffset: 0, duration: 1, stagger: 0.05, ease: "power2.inOut" }, "-=0.2");
        tl.to(logoFillRef.current, { opacity: 1, duration: 0.6, ease: "power2.out" }, "+=0.1");
        tl.to([gridLines, logoPathsRef.current], { opacity: 0.05, duration: 0.6 }, "<");
        
        // Objects fade in 2D
        tl.to(objects, { opacity: 1, scale: 1, duration: 1, stagger: 0.05, ease: "back.out(1)" }, "-=0.3");
        tl.to(connectionLines, { strokeDashoffset: 0, opacity: 0.3, duration: 0.8, stagger: 0.05, ease: "power1.inOut" }, "-=1");

        // Subtle 2D drift instead of complex parallax
        tl.to(objects, { y: "+=5", duration: 1.5, yoyo: true, repeat: 1, ease: "sine.inOut" }, "<");

        // Assembly
        tl.to(objects, { scale: 1.05, duration: 0.8, ease: "power2.inOut" }, "+=0.2");
        tl.to(connectionLines, { opacity: 0, duration: 0.5 }, "<");
        tl.to([logoFillRef.current, logoPathsRef.current, gridLinesRef.current], { opacity: 0, duration: 0.5 }, "<");

        // Camera Dive (2D scale)
        if (browserWindowRef.current) {
          const otherObjects = Array.from(objects || []).filter(el => el !== browserWindowRef.current);
          tl.to(otherObjects, { opacity: 0, scale: 0.7, duration: 0.3, ease: "power2.in" }, "+=0.1");
          tl.to(browserWindowRef.current, { scale: 15, opacity: 0, duration: 0.6, ease: "expo.inOut" }, "-=0.1");
        }
      });

      return () => mm.revert(); // cleanup

    }, 100);

    return () => clearTimeout(timer);
  }, [shouldPlay]);

  if (!shouldPlay || isComplete) return null;

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background overflow-hidden"
      style={{ perspective: "1000px" }}
    >
      {/* Background ambient */}
      <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-secondary/5 opacity-40 mix-blend-screen" />

      {/* SVG Container for Guides & Connecting Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-foreground/20" />
          </pattern>
        </defs>
        
        {/* Blueprint Grid */}
        <g ref={gridLinesRef} className="text-primary/40" strokeWidth="0.5" fill="none" stroke="currentColor">
          <rect width="100%" height="100%" fill="url(#grid)" stroke="none" opacity="0.5" />
          
          {/* Construction Circles & Bezier curves */}
          <circle cx="50%" cy="50%" r="200" strokeDasharray="4 4" />
          <circle cx="50%" cy="50%" r="300" strokeDasharray="2 6" />
          <path d="M 0,200 Q 500,400 1000,200" strokeDasharray="5 5" />
          <path d="M 1000,600 Q 500,400 0,600" strokeDasharray="5 5" />
          
          {/* Crosshairs */}
          <line x1="50%" y1="0" x2="50%" y2="100%" strokeDasharray="10 10" />
          <line x1="0" y1="50%" x2="100%" y2="50%" strokeDasharray="10 10" />
        </g>

        {/* Connection Lines (drawn in Shot 5) */}
        <g ref={connectionLinesRef} className="text-foreground/30" strokeWidth="1" fill="none" stroke="currentColor">
          {/* Connecting browser to other elements (approximate positions) */}
          <path d="M 50% 50% L 35% 30%" />
          <path d="M 50% 50% L 65% 30%" />
          <path d="M 50% 50% L 30% 70%" />
          <path d="M 50% 50% L 70% 70%" />
          <path d="M 35% 30% Q 50% 20% 65% 30%" strokeDasharray="4 4" />
          <path d="M 30% 70% Q 50% 80% 70% 70%" strokeDasharray="4 4" />
        </g>
      </svg>

      {/* Main Vector KiRa Logo */}
      <div className="absolute z-10 w-[300px] h-[100px] flex items-center justify-center">
        <svg viewBox="0 0 200 60" className="w-full h-full overflow-visible">
          {/* Outlines (Drawn in Shot 3) */}
          <g ref={logoPathsRef} stroke="currentColor" className="text-foreground" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* K */}
            <path d="M 20 10 L 20 50" />
            <path d="M 45 10 L 20 30" />
            <path d="M 20 30 L 45 50" />
            {/* i */}
            <path d="M 65 25 L 65 50" />
            <circle cx="65" cy="12" r="2.5" />
            {/* R */}
            <path d="M 85 25 L 85 50" />
            <path d="M 85 25 C 105 25 105 37 85 37" />
            <path d="M 85 37 L 105 50" />
            {/* a */}
            <path d="M 125 40 A 10 10 0 1 1 145 40 A 10 10 0 1 1 125 40" />
            <path d="M 145 25 L 145 50" />
          </g>

          {/* Filled Geometry (Fades in Shot 3) */}
          <g ref={logoFillRef} fill="currentColor" className="text-foreground">
            {/* We recreate a slightly thicker geometric look for the fill */}
            <path d="M18 10h4v40h-4z" />
            <path d="M43.6 8.6l2.8 2.8-23 23-2.8-2.8z" />
            <path d="M20.6 28.6l2.8-2.8 23 23-2.8 2.8z" />
            
            <path d="M63 25h4v25h-4z" />
            <circle cx="65" cy="12" r="3" />
            
            <path d="M83 25h4v25h-4z" />
            <path d="M83 23h12c12 0 12 16 0 16H83v-4h12c7.5 0 7.5-8 0-8H83v-4z" />
            <path d="M82.6 35.6l2.8-2.8 20 20-2.8 2.8z" />
            
            <path d="M135 28c-6.6 0-12 5.4-12 12s5.4 12 12 12 12-5.4 12-12-5.4-12-12-12zm0 20c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8z" />
            <path d="M143 25h4v25h-4z" />
          </g>
        </svg>
      </div>

      {/* Engineering Objects / UI Fragments */}
      <div ref={objectsRef} className="absolute inset-0 z-20 pointer-events-none perspective-[1000px] transform-style-preserve-3d">
        
        {/* Browser Window (Center/Front) */}
        <div 
          ref={browserWindowRef}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-32 glass border border-foreground/10 rounded-xl shadow-2xl flex flex-col overflow-hidden"
          style={{ transform: "translate(-50%, -50%) translateZ(50px)" }}
        >
          <div className="h-6 border-b border-foreground/5 flex items-center px-2 gap-1.5 bg-background/50">
            <div className="w-2 h-2 rounded-full bg-foreground/20" />
            <div className="w-2 h-2 rounded-full bg-foreground/20" />
            <div className="w-2 h-2 rounded-full bg-foreground/20" />
          </div>
          <div className="flex-1 flex items-center justify-center text-foreground/20">
            <Monitor className="w-8 h-8" />
          </div>
        </div>

        {/* Database (Top Left) */}
        <div 
          className="absolute top-[25%] left-[25%] w-24 h-24 glass border border-foreground/10 rounded-xl shadow-xl flex items-center justify-center"
          style={{ transform: "translateZ(-20px) rotateY(15deg)" }}
        >
          <Database className="w-8 h-8 text-primary/80" />
        </div>

        {/* Code / API (Top Right) */}
        <div 
          className="absolute top-[25%] right-[25%] w-24 h-24 glass border border-foreground/10 rounded-xl shadow-xl flex items-center justify-center"
          style={{ transform: "translateZ(-40px) rotateY(-15deg)" }}
        >
          <Code className="w-8 h-8 text-secondary/80" />
        </div>

        {/* Phone (Bottom Left) */}
        <div 
          className="absolute bottom-[25%] left-[30%] w-16 h-28 glass border border-foreground/10 rounded-xl shadow-xl flex items-center justify-center"
          style={{ transform: "translateZ(20px) rotateX(10deg) rotateZ(-5deg)" }}
        >
          <Smartphone className="w-6 h-6 text-foreground/60" />
        </div>

        {/* Server / Cloud (Bottom Right) */}
        <div 
          className="absolute bottom-[25%] right-[30%] w-28 h-20 glass border border-foreground/10 rounded-xl shadow-xl flex items-center justify-center"
          style={{ transform: "translateZ(10px) rotateX(-5deg) rotateZ(5deg)" }}
        >
          <Cloud className="w-8 h-8 text-blue-500/80" />
        </div>

      </div>
    </div>
  );
}
