"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Smartphone, Database, Cloud, Code, Monitor } from "lucide-react";

export function Intro() {
  const [shouldPlay, setShouldPlay] = useState(true);
  const [isComplete, setIsComplete] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const logoPathsRef = useRef<SVGGElement>(null);
  const logoFillRef = useRef<SVGGElement>(null);
  const desktopObjectsRef = useRef<HTMLDivElement>(null);
  const mobileObjectsRef = useRef<HTMLDivElement>(null);
  const browserWindowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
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

    // Give DOM one frame to render before we read path lengths
    const timer = requestAnimationFrame(() => {
      const logoPaths = logoPathsRef.current
        ? Array.from(logoPathsRef.current.querySelectorAll("path, circle"))
        : [];

      // Set each path's dash so it starts invisible — letter draw-on effect
      // Also set the parent group visible (it starts opacity:0 to prevent flash)
      gsap.set(logoPathsRef.current, { opacity: 1 });
      logoPaths.forEach((el: any) => {
        const len = el.getTotalLength ? el.getTotalLength() : 200;
        gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
      });

      const isMobile = window.innerWidth < 768;

      if (isMobile) {
        // ── MOBILE: fast, 2D, ~2s total ──────────────────────────────────
        const mobileObjects = mobileObjectsRef.current
          ? Array.from(mobileObjectsRef.current.children)
          : [];
        gsap.set(mobileObjects, { opacity: 0, y: 12 });

        const tl = gsap.timeline({
          onComplete: () => {
            gsap.to(containerRef.current, {
              opacity: 0,
              duration: 0.3,
              ease: "power2.inOut",
              onComplete: () => setIsComplete(true),
            });
          },
        });

        // 1. Draw letters
        tl.to(logoPaths, {
          strokeDashoffset: 0,
          duration: 0.7,
          stagger: 0.06,
          ease: "power2.out",
        });

        // 2. Fill appears
        tl.to(
          logoFillRef.current,
          { opacity: 1, duration: 0.4, ease: "power2.out" },
          "-=0.1"
        );

        // 3. Icons pop in
        tl.to(
          mobileObjects,
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.07, ease: "back.out(1.2)" },
          "+=0.15"
        );

        // 4. Brief pause then exit
        tl.to({}, { duration: 0.5 });
        tl.to(mobileObjects, {
          opacity: 0,
          y: -8,
          duration: 0.25,
          stagger: 0.04,
          ease: "power2.in",
        });
        tl.to(
          [logoFillRef.current, logoPathsRef.current],
          { opacity: 0, duration: 0.3 },
          "<"
        );
      } else {
        // ── DESKTOP: premium but faster, ~3.5s total ─────────────────────
        const desktopObjects = desktopObjectsRef.current
          ? Array.from(desktopObjectsRef.current.children)
          : [];
        gsap.set(desktopObjects, { opacity: 0, scale: 0.85, y: 20 });

        const tl = gsap.timeline({
          onComplete: () => {
            gsap.to(containerRef.current, {
              opacity: 0,
              duration: 0.4,
              ease: "power2.inOut",
              onComplete: () => setIsComplete(true),
            });
          },
        });

        // 1. Draw letters
        tl.to(logoPaths, {
          strokeDashoffset: 0,
          duration: 0.9,
          stagger: 0.07,
          ease: "power2.out",
        });

        // 2. Fill fades in, strokes fade out
        tl.to(
          logoFillRef.current,
          { opacity: 1, duration: 0.5, ease: "power2.out" },
          "-=0.15"
        );
        tl.to(
          logoPathsRef.current,
          { opacity: 0.1, duration: 0.4 },
          "<"
        );

        // 3. Engineering objects rise in
        tl.to(
          desktopObjects,
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: "back.out(1.3)",
          },
          "+=0.1"
        );

        // 4. Gentle float
        tl.to(
          desktopObjects,
          { y: "+=10", duration: 1.2, yoyo: true, repeat: 1, ease: "sine.inOut" },
          "<"
        );

        // 5. Exit — browser window zooms to fill screen
        tl.to(
          [logoFillRef.current, logoPathsRef.current],
          { opacity: 0, duration: 0.5 },
          "+=0.1"
        );

        if (browserWindowRef.current) {
          const others = desktopObjects.filter(
            (el) => el !== browserWindowRef.current
          );
          tl.to(others, {
            opacity: 0,
            scale: 0.6,
            duration: 0.35,
            ease: "power2.in",
          });
          tl.to(
            browserWindowRef.current,
            { scale: 25, opacity: 0, duration: 0.7, ease: "expo.inOut" },
            "-=0.15"
          );
        }
      }
    });

    return () => cancelAnimationFrame(timer);
  }, [shouldPlay]);

  if (!shouldPlay || isComplete) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background overflow-hidden"
    >
      {/* Subtle ambient glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-secondary/5 opacity-50 pointer-events-none" />

      {/* ── KiRa Logo ─────────────────────────────────────────────── */}
      <div className="absolute z-30 w-[180px] h-[60px] sm:w-[240px] sm:h-[80px] md:w-[320px] md:h-[108px] flex items-center justify-center">
        <svg viewBox="0 0 200 60" className="w-full h-full overflow-visible">

          {/* Stroke outlines — drawn on by GSAP, start invisible via dashoffset */}
          <g
            ref={logoPathsRef}
            stroke="currentColor"
            className="text-foreground"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ opacity: 0 }}
          >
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

          {/* Filled geometry — hidden until letters finish drawing */}
          <g
            ref={logoFillRef}
            fill="currentColor"
            className="text-foreground"
            style={{ opacity: 0 }}
          >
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

      {/* ── Mobile icons (2D, no overflow) ────────────────────────── */}
      <div
        ref={mobileObjectsRef}
        className="absolute bottom-14 left-0 right-0 z-20 pointer-events-none flex md:hidden items-center justify-center gap-4 px-8"
      >
        {[
          { Icon: Monitor, color: "text-foreground/50" },
          { Icon: Database, color: "text-primary/70" },
          { Icon: Code, color: "text-secondary/80" },
          { Icon: Cloud, color: "text-blue-400/80" },
        ].map(({ Icon, color }, i) => (
          <div
            key={i}
            className="w-14 h-14 glass border border-foreground/10 rounded-xl shadow-lg flex items-center justify-center flex-shrink-0"
          >
            <Icon className={`w-6 h-6 ${color}`} />
          </div>
        ))}
      </div>

      {/* ── Desktop engineering objects (3D) ──────────────────────── */}
      <div
        ref={desktopObjectsRef}
        className="absolute inset-0 z-20 pointer-events-none hidden md:block"
        style={{ perspective: "1000px", pointerEvents: "none" }}
      >
        {/* Browser — bottom right corner */}
        <div
          ref={browserWindowRef}
          className="absolute bottom-[12%] right-[8%] w-52 h-36 glass border border-foreground/10 rounded-xl shadow-2xl flex flex-col overflow-hidden"
          style={{ transform: "translateZ(40px) rotate(-3deg)" }}
        >
          <div className="h-7 border-b border-foreground/5 flex items-center px-3 gap-1.5 bg-background/60">
            <div className="w-2 h-2 rounded-full bg-foreground/20" />
            <div className="w-2 h-2 rounded-full bg-foreground/20" />
            <div className="w-2 h-2 rounded-full bg-foreground/20" />
          </div>
          <div className="flex-1 flex items-center justify-center text-foreground/20">
            <Monitor className="w-8 h-8" />
          </div>
        </div>

        {/* Database — top left */}
        <div
          className="absolute top-[10%] left-[8%] w-24 h-24 glass border border-foreground/10 rounded-xl shadow-xl flex items-center justify-center"
          style={{ transform: "translateZ(-20px) rotateY(12deg)" }}
        >
          <Database className="w-8 h-8 text-primary/80" />
        </div>

        {/* Code — top right */}
        <div
          className="absolute top-[10%] right-[8%] w-24 h-24 glass border border-foreground/10 rounded-xl shadow-xl flex items-center justify-center"
          style={{ transform: "translateZ(-35px) rotateY(-12deg)" }}
        >
          <Code className="w-8 h-8 text-secondary/80" />
        </div>

        {/* Phone — bottom left */}
        <div
          className="absolute bottom-[12%] left-[8%] w-16 h-28 glass border border-foreground/10 rounded-xl shadow-xl flex items-center justify-center"
          style={{ transform: "translateZ(15px) rotateX(8deg) rotateZ(-4deg)" }}
        >
          <Smartphone className="w-6 h-6 text-foreground/60" />
        </div>

        {/* Cloud — mid left */}
        <div
          className="absolute top-[40%] left-[5%] w-28 h-20 glass border border-foreground/10 rounded-xl shadow-xl flex items-center justify-center"
          style={{ transform: "translateZ(8px) rotateX(-4deg) rotateZ(4deg)" }}
        >
          <Cloud className="w-8 h-8 text-blue-500/80" />
        </div>
      </div>
    </div>
  );
}
