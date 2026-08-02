"use client";

import React, { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface JourneyVisualsProps {
  scrollContainer: React.RefObject<HTMLDivElement | null>;
}

export function JourneyVisuals({ scrollContainer }: JourneyVisualsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Scene Refs
  const discoveryRef = useRef<HTMLDivElement>(null);
  const designRef = useRef<HTMLDivElement>(null);
  const engineeringRef = useRef<HTMLDivElement>(null);
  const testingRef = useRef<HTMLDivElement>(null);
  const deploymentRef = useRef<HTMLDivElement>(null);
  const growthRef = useRef<HTMLDivElement>(null);

  // Discovery Sub-refs
  const stickyNotesRef = useRef<HTMLDivElement>(null);
  const featureCardRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const container = scrollContainer.current;
      if (!container) return;

      // Reset all scenes to default state except Scene 1
      gsap.set([designRef.current, engineeringRef.current, testingRef.current, deploymentRef.current, growthRef.current], {
        opacity: 0,
        y: 40,
        scale: 0.95,
        pointerEvents: "none"
      });

      // -----------------------------------------------------
      // Scene 1: Discovery Animations (Scrub within Scene 1)
      // -----------------------------------------------------
      gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: () => `top+=${window.innerHeight} top`,
          scrub: 1,
        }
      })
      .to(stickyNotesRef.current, { x: -20, opacity: 0, scale: 0.8 }, 0.2)
      .fromTo(featureCardRef.current, { opacity: 0, scale: 0.8, x: 20 }, { opacity: 1, scale: 1, x: 0 }, 0.4);

      // -----------------------------------------------------
      // Scene 1 -> Scene 2 (Discovery -> Design)
      // -----------------------------------------------------
      gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: () => `top+=${window.innerHeight} top`,
          end: () => `top+=${window.innerHeight * 2} top`,
          scrub: 1,
        }
      })
      .to(discoveryRef.current, { opacity: 0, scale: 0.9, y: -40, pointerEvents: "none", ease: "power2.inOut" }, 0)
      .to(designRef.current, { opacity: 1, scale: 1, y: 0, pointerEvents: "auto", ease: "power2.inOut" }, 0.2);

      // -----------------------------------------------------
      // Scene 2 -> Scene 3 (Design -> Engineering)
      // -----------------------------------------------------
      gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: () => `top+=${window.innerHeight * 2} top`,
          end: () => `top+=${window.innerHeight * 3} top`,
          scrub: 1,
        }
      })
      .to(designRef.current, { opacity: 0, scale: 0.9, y: -40, pointerEvents: "none", ease: "power2.inOut" }, 0)
      .to(engineeringRef.current, { opacity: 1, scale: 1, y: 0, pointerEvents: "auto", ease: "power2.inOut" }, 0.2);

      // -----------------------------------------------------
      // Scene 3 -> Scene 4 (Engineering -> Testing)
      // -----------------------------------------------------
      gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: () => `top+=${window.innerHeight * 3} top`,
          end: () => `top+=${window.innerHeight * 4} top`,
          scrub: 1,
        }
      })
      .to(engineeringRef.current, { opacity: 0, scale: 0.9, y: -40, pointerEvents: "none", ease: "power2.inOut" }, 0)
      .to(testingRef.current, { opacity: 1, scale: 1, y: 0, pointerEvents: "auto", ease: "power2.inOut" }, 0.2);

      // -----------------------------------------------------
      // Scene 4 -> Scene 5 (Testing -> Deployment)
      // -----------------------------------------------------
      gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: () => `top+=${window.innerHeight * 4} top`,
          end: () => `top+=${window.innerHeight * 5} top`,
          scrub: 1,
        }
      })
      .to(testingRef.current, { opacity: 0, scale: 0.9, y: -40, pointerEvents: "none", ease: "power2.inOut" }, 0)
      .to(deploymentRef.current, { opacity: 1, scale: 1, y: 0, pointerEvents: "auto", ease: "power2.inOut" }, 0.2);

      // -----------------------------------------------------
      // Scene 5 -> Scene 6 (Deployment -> Growth)
      // -----------------------------------------------------
      gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: () => `top+=${window.innerHeight * 5} top`,
          end: () => `top+=${window.innerHeight * 6} top`,
          scrub: 1,
        }
      })
      .to(deploymentRef.current, { opacity: 0, scale: 0.9, y: -40, pointerEvents: "none", ease: "power2.inOut" }, 0)
      .to(growthRef.current, { opacity: 1, scale: 1, y: 0, pointerEvents: "auto", ease: "power2.inOut" }, 0.2);

    }, containerRef);

    return () => ctx.revert();
  }, [scrollContainer]);

  return (
    <div ref={containerRef} className="relative w-full h-full max-w-xl flex items-center justify-center">
      
      {/* SCENE 1: DISCOVERY (Premium Desk Visuals) */}
      <div ref={discoveryRef} className="absolute inset-0 flex flex-col items-center justify-center p-8 transition-transform duration-300">
        <div className="relative w-[420px] h-[280px] bg-background/50 rounded-2xl border border-foreground/5 shadow-[0_15px_40px_rgba(0,0,0,0.02)] p-6 flex flex-col justify-between overflow-hidden">
          
          {/* Desk Surface Details */}
          <div className="absolute top-4 right-4 flex gap-2">
            <span className="text-[10px] uppercase font-mono tracking-wider text-muted">Discovery Desk</span>
          </div>

          <div className="flex justify-between items-start">
            {/* Notebook & Pencil */}
            <div className="w-[180px] h-[130px] bg-white border border-foreground/5 rounded-lg shadow-sm p-3 relative flex flex-col gap-2 rotate-[-2deg]">
              <div className="w-12 h-2.5 bg-foreground/10 rounded-full" />
              <div className="w-full h-1 bg-foreground/5 rounded-full" />
              <div className="w-[90%] h-1 bg-foreground/5 rounded-full" />
              <div className="w-[95%] h-1 bg-foreground/5 rounded-full" />
              
              {/* Brainstorm sketches */}
              <svg className="w-16 h-12 text-primary/40 mt-2 self-center" fill="none" viewBox="0 0 100 100" stroke="currentColor">
                <path d="M10 50 Q 30 20 50 50 T 90 50" strokeWidth="3" />
                <circle cx="50" cy="50" r="10" strokeWidth="2" strokeDasharray="3" />
              </svg>

              {/* Pencil */}
              <div className="absolute -right-8 top-10 w-24 h-1 bg-amber-700/80 rounded-full rotate-[35deg] border border-amber-900/10">
                <div className="absolute right-0 w-2 h-1 bg-foreground/40 rounded-r-full" />
              </div>
            </div>

            {/* Research & Roadmap Cards */}
            <div className="flex flex-col gap-3 w-[160px]">
              <div className="p-3 bg-white border border-foreground/5 rounded-lg shadow-sm flex flex-col gap-1.5 rotate-[3deg]">
                <div className="text-[9px] font-bold text-primary">USER RESEARCH</div>
                <div className="w-full h-1 bg-foreground/10 rounded-full" />
                <div className="w-[80%] h-1 bg-foreground/10 rounded-full" />
              </div>
              <div className="p-3 bg-white border border-foreground/5 rounded-lg shadow-sm flex flex-col gap-1.5 rotate-[-1deg]">
                <div className="text-[9px] font-bold text-secondary-accent text-cyan-500">ROADMAP</div>
                <div className="w-full h-1 bg-foreground/10 rounded-full" />
                <div className="w-[70%] h-1 bg-foreground/10 rounded-full" />
              </div>
            </div>
          </div>

          {/* Sticky Notes & Feature Cards */}
          <div className="flex justify-between items-end mt-4">
            <div ref={stickyNotesRef} className="flex gap-2">
              <div className="w-10 h-10 bg-yellow-100 rounded-sm shadow-sm rotate-[-8deg] flex items-center justify-center text-[8px] font-semibold text-yellow-700">idea</div>
              <div className="w-10 h-10 bg-cyan-100 rounded-sm shadow-sm rotate-[5deg] flex items-center justify-center text-[8px] font-semibold text-cyan-700">users</div>
            </div>

            <div ref={featureCardRef} className="w-[200px] p-3 glass rounded-xl border border-primary/20 shadow-md flex items-center gap-3">
              <div className="w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center">
                <svg className="w-3.5 h-3.5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
              </div>
              <div className="flex-1">
                <div className="text-[10px] font-bold text-foreground">FEATURE PROPOSAL</div>
                <div className="w-full h-1 bg-foreground/10 rounded-full mt-1" />
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* SCENE 2: PRODUCT DESIGN (Unfolding wireframes & layouts) */}
      <div ref={designRef} className="absolute inset-0 flex items-center justify-center p-8 transition-transform duration-300">
        <div className="relative w-[440px] h-[320px] flex items-center justify-center">
          
          {/* Design Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800b_1px,transparent_1px),linear-gradient(to_bottom,#8080800b_1px,transparent_1px)] bg-[size:16px_16px] rounded-3xl border border-foreground/5" />
          
          {/* Wireframe Mockup */}
          <div className="relative w-[340px] h-[220px] bg-white border border-foreground/10 rounded-xl shadow-xl p-4 flex flex-col gap-3 z-10">
            <div className="flex justify-between items-center border-b border-foreground/5 pb-2">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-foreground/10" />
                <div className="w-2.5 h-2.5 rounded-full bg-foreground/10" />
                <div className="w-2.5 h-2.5 rounded-full bg-foreground/10" />
              </div>
              <div className="w-24 h-3 bg-foreground/5 rounded-full" />
            </div>
            
            <div className="grid grid-cols-3 gap-2 mt-1">
              <div className="col-span-2 h-20 border border-dashed border-foreground/20 rounded-lg flex items-center justify-center">
                <span className="text-[10px] text-muted uppercase tracking-wider font-mono">Hero Mockup</span>
              </div>
              <div className="h-20 flex flex-col gap-2">
                <div className="w-full h-8 bg-foreground/5 rounded-md" />
                <div className="w-full h-8 bg-foreground/5 rounded-md" />
              </div>
            </div>

            <div className="flex justify-between items-center mt-2">
              <div className="w-16 h-4 bg-primary/20 rounded-md" />
              <div className="w-20 h-4 bg-foreground/5 rounded-md" />
            </div>
          </div>

          {/* Floating Mobile UI screen */}
          <div className="absolute -right-6 top-6 w-[120px] h-[240px] bg-white border border-foreground/10 rounded-2xl shadow-2xl p-3 flex flex-col gap-3 rotate-[6deg] z-20">
            <div className="w-12 h-3.5 bg-foreground/5 rounded-full mx-auto" />
            <div className="w-full h-24 border border-dashed border-foreground/20 rounded-lg flex items-center justify-center">
              <span className="text-[8px] text-muted">UI Screen</span>
            </div>
            <div className="w-full h-2 bg-foreground/10 rounded-full" />
            <div className="w-2/3 h-2 bg-foreground/10 rounded-full" />
            <div className="w-full h-7 bg-primary rounded-lg mt-auto" />
          </div>

        </div>
      </div>

      {/* SCENE 3: ENGINEERING (VS Code Editor, Git, DB schema, browsers) */}
      <div ref={engineeringRef} className="absolute inset-0 flex items-center justify-center p-8 transition-transform duration-300">
        <div className="relative w-[450px] h-[340px] flex items-center justify-center">
          
          {/* Main IDE Window */}
          <div className="relative w-[340px] h-[240px] bg-zinc-950 rounded-xl shadow-2xl p-4 flex flex-col gap-2.5 z-10 border border-white/5">
            <div className="flex gap-1.5 border-b border-white/5 pb-2">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
              <span className="text-[9px] text-zinc-500 font-mono ml-4">App.tsx</span>
            </div>
            <div className="font-mono text-[10px] space-y-1.5 text-zinc-400">
              <div><span className="text-purple-400">import</span> React <span className="text-purple-400">from</span> <span className="text-emerald-400">&quot;react&quot;</span>;</div>
              <div><span className="text-blue-400">const</span> <span className="text-yellow-400">App</span> = () =&gt; &#123;</div>
              <div className="pl-4"><span className="text-purple-400">return</span> (</div>
              <div className="pl-8 text-emerald-400">&lt;<span className="text-blue-400">KiRaStudio</span> className=<span className="text-yellow-400">&quot;premium&quot;</span>&gt;</div>
              <div className="pl-12 text-zinc-500">{"// Engineering software with precision"}</div>
              <div className="pl-8 text-emerald-400">&lt;/<span className="text-blue-400">KiRaStudio</span>&gt;</div>
              <div className="pl-4">);</div>
              <div>&#125;</div>
            </div>
          </div>

          {/* Floating Database Schema / API node */}
          <div className="absolute -left-8 bottom-6 w-[180px] h-[130px] glass rounded-xl shadow-xl p-3 border border-foreground/5 z-20 flex flex-col gap-2 -rotate-[4deg]">
            <div className="flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" /></svg>
              <span className="text-[10px] font-bold text-foreground">DB Schema</span>
            </div>
            <div className="flex flex-col gap-1.5 font-mono text-[8px] text-muted">
              <div className="flex justify-between border-b border-foreground/5 pb-1">
                <span>id</span>
                <span className="text-primary font-bold">uuid</span>
              </div>
              <div className="flex justify-between border-b border-foreground/5 pb-1">
                <span>name</span>
                <span className="text-primary font-bold">varchar</span>
              </div>
              <div className="flex justify-between">
                <span>created_at</span>
                <span className="text-primary font-bold">timestamp</span>
              </div>
            </div>
          </div>

          {/* Floating Git branch tree */}
          <div className="absolute -right-4 top-8 p-3 glass rounded-xl border border-foreground/5 shadow-lg flex flex-col gap-2 z-0 rotate-[3deg]">
            <div className="text-[9px] uppercase font-mono tracking-wider text-muted">Git Tree</div>
            <svg className="w-20 h-10 text-primary" fill="none" viewBox="0 0 100 50" stroke="currentColor" strokeWidth="2">
              <path d="M10 25 h80 M30 25 Q 45 5 60 25" strokeLinecap="round" />
              <circle cx="20" cy="25" r="4" fill="currentColor" />
              <circle cx="50" cy="11" r="4" fill="currentColor" />
              <circle cx="80" cy="25" r="4" fill="currentColor" />
            </svg>
          </div>

        </div>
      </div>

      {/* SCENE 4: TESTING (Pipeline validating, performance score) */}
      <div ref={testingRef} className="absolute inset-0 flex items-center justify-center p-8 transition-transform duration-300">
        <div className="relative w-[440px] h-[320px] flex items-center justify-center">
          
          {/* Main Validation Check list */}
          <div className="w-[280px] glass rounded-2xl shadow-xl p-5 border border-foreground/5 flex flex-col gap-4 z-10">
            <h4 className="text-xs uppercase tracking-wider font-mono text-muted">Testing Suite</h4>
            
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-green-100 flex items-center justify-center">
                  <svg className="w-2.5 h-2.5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                <span className="text-xs text-foreground font-medium">Unit Tests Passed</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-green-100 flex items-center justify-center">
                  <svg className="w-2.5 h-2.5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                <span className="text-xs text-foreground font-medium">Lighthouse Audit Valid</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-green-100 flex items-center justify-center">
                  <svg className="w-2.5 h-2.5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                <span className="text-xs text-foreground font-medium">E2E Flow Verified</span>
              </div>
            </div>
            
            <div className="w-full h-1 bg-green-500 rounded-full mt-2" />
          </div>

          {/* Performance Badge */}
          <div className="absolute -right-8 bottom-12 w-28 h-28 rounded-full bg-gradient-to-tr from-green-500 to-emerald-400 p-1 shadow-xl rotate-[12deg] z-20 flex items-center justify-center text-white">
            <div className="w-full h-full rounded-full bg-card flex flex-col justify-center items-center">
              <span className="text-3xl font-heading font-black text-green-500">100</span>
              <span className="text-[8px] uppercase tracking-wider text-muted font-bold">Performance</span>
            </div>
          </div>

        </div>
      </div>

      {/* SCENE 5: DEPLOYMENT (Global network expands) */}
      <div ref={deploymentRef} className="absolute inset-0 flex items-center justify-center p-8 transition-transform duration-300">
        <div className="relative w-[440px] h-[320px] flex items-center justify-center">
          
          {/* Globe/Network Layout */}
          <svg className="absolute w-[360px] h-[260px] text-primary/10" fill="none" viewBox="0 0 400 300">
             {/* Map outline or grid */}
             <circle cx="200" cy="150" r="120" stroke="currentColor" strokeWidth="1" strokeDasharray="5 5" />
             <circle cx="200" cy="150" r="80" stroke="currentColor" strokeWidth="1" />
             <circle cx="200" cy="150" r="40" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
             
             {/* Connective nodes */}
             <line x1="200" y1="150" x2="100" y2="80" stroke="var(--color-primary)" strokeWidth="1.5" />
             <line x1="200" y1="150" x2="300" y2="120" stroke="var(--color-secondary)" strokeWidth="1.5" />
             <line x1="200" y1="150" x2="160" y2="230" stroke="var(--color-primary)" strokeWidth="1.5" />
             <line x1="200" y1="150" x2="280" y2="210" stroke="var(--color-secondary)" strokeWidth="1.5" />

             {/* Animated pulsing elements */}
             <circle cx="200" cy="150" r="8" fill="var(--color-primary)" />
             <circle cx="100" cy="80" r="5" fill="var(--color-secondary)" />
             <circle cx="300" cy="120" r="5" fill="var(--color-primary)" />
             <circle cx="160" cy="230" r="5" fill="var(--color-secondary)" />
             <circle cx="280" cy="210" r="5" fill="var(--color-primary)" />
          </svg>

          {/* Active status bubble */}
          <div className="absolute top-6 p-4 glass rounded-full border border-green-500/30 shadow-lg flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-ping" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 absolute" />
            <span className="text-[10px] font-bold text-foreground tracking-wider uppercase">Live Production</span>
          </div>

        </div>
      </div>

      {/* SCENE 6: GROWTH (Active dashboard & Analytics) */}
      <div ref={growthRef} className="absolute inset-0 flex items-center justify-center p-8 transition-transform duration-300">
        <div className="relative w-[440px] h-[320px] flex items-center justify-center">
          
          {/* Main Dashboard Card */}
          <div className="relative w-[340px] h-[260px] glass rounded-3xl p-5 border border-foreground/5 shadow-2xl flex flex-col justify-between">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-[10px] text-muted uppercase font-mono tracking-wider">Growth Overview</span>
                <h4 className="text-3xl font-heading font-black text-foreground mt-1">$48,290.00</h4>
              </div>
              <div className="text-right">
                <span className="text-[9px] text-green-600 font-bold uppercase tracking-wider block">+142%</span>
                <span className="text-[8px] text-muted">Monthly Revenue</span>
              </div>
            </div>

            {/* Micro Graph */}
            <div className="h-28 w-full bg-gradient-to-t from-primary/5 to-transparent border-t border-primary/20 rounded-xl relative overflow-hidden mt-3">
              <svg className="absolute bottom-0 w-full h-full text-primary" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M0 80 Q 20 60 40 70 T 70 30 T 100 10" fill="none" stroke="currentColor" strokeWidth="2.5" />
                <path d="M0 80 Q 20 60 40 70 T 70 30 T 100 10 L 100 100 L 0 100 Z" fill="currentColor" opacity="0.05" />
              </svg>
            </div>

            {/* Performance Stats */}
            <div className="flex gap-4 mt-3">
              <div className="flex-1 glass bg-secondary/5 rounded-xl border border-secondary/10 p-2.5 text-center">
                <div className="text-[8px] uppercase tracking-wider text-muted font-bold">Conversion</div>
                <div className="text-sm font-black text-foreground mt-0.5">4.8%</div>
              </div>
              <div className="flex-1 glass bg-primary/5 rounded-xl border border-primary/10 p-2.5 text-center">
                <div className="text-[8px] uppercase tracking-wider text-muted font-bold">New Customers</div>
                <div className="text-sm font-black text-foreground mt-0.5">+1,290</div>
              </div>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}
