"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ProductShowcaseProps {
  id: string;
}

export function ProductShowcase({ id }: ProductShowcaseProps) {
  switch (id) {
    case "web-apps":
      return <WebAppsVisual />;
    case "mobile-apps":
      return <MobileAppsVisual />;
    case "ai-solutions":
      return <AiSolutionsVisual />;
    case "automation":
      return <AutomationVisual />;
    case "ui-ux":
      return <UiUxVisual />;
    case "cloud-backend":
      return <CloudBackendVisual />;
    default:
      return null;
  }
}

// -----------------------------------------------------------------
// 1. Web Applications (Floating 3D Browser tracking mouse)
// -----------------------------------------------------------------
function WebAppsVisual() {
  const browserRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = browserRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Relative coordinates (-0.5 to 0.5)
    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;

    // Apply rotation range (-10 to 10 degrees)
    setRotate({
      x: -mouseY * 16,
      y: mouseX * 16,
    });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div 
      className="perspective-1000 w-full h-full flex items-center justify-center cursor-default"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        ref={browserRef}
        animate={{ rotateX: rotate.x, rotateY: rotate.y }}
        transition={{ type: "spring", stiffness: 150, damping: 20 }}
        className="w-[400px] h-[260px] bg-white border border-foreground/10 rounded-2xl shadow-[0_30px_60px_rgba(0,0,0,0.06)] overflow-hidden flex flex-col transform-gpu"
      >
        {/* Browser Top Bar */}
        <div className="h-10 bg-zinc-50 border-b border-foreground/5 flex items-center px-4 justify-between">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
          </div>
          <div className="w-40 h-5 bg-foreground/5 rounded-full flex items-center justify-center text-[8px] text-muted font-mono">
            kira-app.dev
          </div>
          <div className="w-4" />
        </div>

        {/* Dashboard Content Mockup */}
        <div className="flex-1 p-5 flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div className="w-20 h-4 bg-foreground/10 rounded-full" />
            <div className="w-12 h-6 bg-primary/10 text-primary text-[10px] font-bold rounded-md flex items-center justify-center">Active</div>
          </div>

          <div className="grid grid-cols-3 gap-3 flex-1">
            <div className="glass bg-primary/5 border border-primary/10 rounded-xl p-3 flex flex-col justify-between">
              <span className="text-[8px] text-muted uppercase font-mono">Sales</span>
              <span className="text-sm font-heading font-black text-foreground">$14.2k</span>
            </div>
            <div className="glass bg-secondary-accent bg-cyan-50/50 border border-cyan-200/50 rounded-xl p-3 flex flex-col justify-between">
              <span className="text-[8px] text-muted uppercase font-mono">Visitors</span>
              <span className="text-sm font-heading font-black text-foreground">8.9k</span>
            </div>
            <div className="glass border border-foreground/5 rounded-xl p-3 flex flex-col justify-between">
              <span className="text-[8px] text-muted uppercase font-mono">Uptime</span>
              <span className="text-sm font-heading font-black text-green-500">100%</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// -----------------------------------------------------------------
// 2. Mobile Applications ( 스마트폰 화면 전환 )
// -----------------------------------------------------------------
function MobileAppsVisual() {
  const [currentScreen, setCurrentScreen] = useState(0);

  const screens = [
    { title: "Home Feed", color: "bg-gradient-to-br from-primary to-indigo-600", text: "Dashboard Overview" },
    { title: "Analytics", color: "bg-gradient-to-br from-indigo-500 to-purple-600", text: "Visual Performance Charts" },
    { title: "Settings", color: "bg-gradient-to-br from-zinc-800 to-zinc-950", text: "Studio Customization Options" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentScreen((prev) => (prev + 1) % screens.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [screens.length]);

  return (
    <div className="w-full h-full flex items-center justify-center relative">
      <div className="relative w-[150px] h-[300px] bg-zinc-950 rounded-[2.5rem] p-3 shadow-2xl border-4 border-zinc-800 flex flex-col overflow-hidden">
        {/* Dynamic Island */}
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-14 h-4 bg-black rounded-full z-30" />
        
        {/* Animated screens */}
        <div className="flex-1 rounded-[2rem] overflow-hidden relative z-10 flex flex-col justify-between p-4 text-white">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScreen}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className={`absolute inset-0 ${screens[currentScreen].color} p-4 flex flex-col justify-between pt-10`}
            >
              <div>
                <span className="text-[9px] uppercase tracking-wider text-white/60 font-mono">Mobile App</span>
                <h4 className="text-xl font-heading font-black mt-1 leading-tight">{screens[currentScreen].title}</h4>
              </div>

              <div className="text-[10px] text-white/80 leading-relaxed font-sans">
                {screens[currentScreen].text}
              </div>

              <div className="w-full h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-[10px] font-bold">
                Swipe next
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------
// 3. AI Solutions ( Prediction / Nodes flow )
// -----------------------------------------------------------------
function AiSolutionsVisual() {
  return (
    <div className="w-full h-full flex items-center justify-center relative">
      <div className="relative w-[340px] h-[260px] glass rounded-3xl p-5 border border-foreground/5 shadow-2xl flex flex-col justify-between overflow-hidden">
        
        {/* Neural Connective overlay using SVGs */}
        <svg className="absolute inset-0 w-full h-full opacity-30 text-primary" fill="none" viewBox="0 0 340 260">
          <line x1="50" y1="50" x2="160" y2="120" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="160" y1="120" x2="280" y2="60" stroke="currentColor" strokeWidth="1.5" />
          <line x1="160" y1="120" x2="180" y2="210" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2" />
          <circle cx="50" cy="50" r="4" fill="currentColor" />
          <circle cx="160" cy="120" r="6" fill="currentColor" />
          <circle cx="280" cy="60" r="4" fill="currentColor" />
        </svg>

        <div className="flex justify-between items-center z-10">
          <div>
            <span className="text-[10px] uppercase font-mono tracking-wider text-muted">Prediction Engine</span>
            <h4 className="text-xl font-heading font-black text-foreground mt-1">AI Prediction</h4>
          </div>
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
          </div>
        </div>

        {/* Prediction Chart */}
        <div className="h-28 w-full bg-gradient-to-t from-primary/5 to-transparent border-t border-primary/20 rounded-xl relative overflow-hidden mt-4 z-10">
          <svg className="absolute bottom-0 w-full h-full text-primary" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 80 C 30 75, 40 40, 70 50 T 100 20" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <circle cx="70" cy="50" r="3" fill="var(--color-primary)" />
            <circle cx="100" cy="20" r="3" fill="var(--color-secondary)" />
          </svg>
        </div>

        <div className="text-[9px] font-mono text-muted uppercase tracking-wider text-right mt-2 z-10">
          98.4% accuracy rate
        </div>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------
// 4. Automation ( Workflow Builder )
// -----------------------------------------------------------------
function AutomationVisual() {
  return (
    <div className="w-full h-full flex items-center justify-center relative">
      <div className="relative w-[340px] h-[260px] bg-background border border-foreground/5 rounded-3xl p-5 shadow-xl flex flex-col gap-4 overflow-hidden">
        <div className="flex justify-between items-center">
          <span className="text-[10px] uppercase font-mono tracking-wider text-muted">Automation Flow</span>
          <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
        </div>

        {/* Connected blocks */}
        <div className="flex flex-col gap-3 flex-1 relative justify-center">
          
          {/* Node 1 */}
          <div className="p-3 bg-white border border-foreground/5 rounded-xl flex justify-between items-center shadow-sm w-4/5">
             <div className="flex items-center gap-2">
               <div className="w-5 h-5 rounded bg-blue-100 flex items-center justify-center text-[10px] text-blue-600 font-bold">API</div>
               <span className="text-[10px] font-medium text-foreground">Webhook Triggered</span>
             </div>
             <span className="text-[9px] font-mono text-muted">/event</span>
          </div>

          {/* Connection Line */}
          <div className="w-0.5 h-6 bg-primary/45 ml-6" />

          {/* Node 2 */}
          <div className="p-3 bg-white border border-primary/20 rounded-xl flex justify-between items-center shadow-md w-4/5 self-end">
             <div className="flex items-center gap-2">
               <div className="w-5 h-5 rounded bg-primary/10 flex items-center justify-center">
                 <svg className="w-3 h-3 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
               </div>
               <span className="text-[10px] font-medium text-foreground">Push Notification</span>
             </div>
             <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[8px] font-bold rounded-full">Sent</span>
          </div>

        </div>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------
// 5. UI/UX Design ( Canvas mockups )
// -----------------------------------------------------------------
function UiUxVisual() {
  return (
    <div className="w-full h-full flex items-center justify-center relative">
      <div className="relative w-[340px] h-[260px] glass rounded-3xl p-5 border border-foreground/5 shadow-2xl flex flex-col justify-between overflow-hidden">
        
        {/* Prototype Canvas lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800b_1px,transparent_1px),linear-gradient(to_bottom,#8080800b_1px,transparent_1px)] bg-[size:12px_12px]" />
        
        <div className="flex justify-between items-center z-10">
          <span className="text-[10px] uppercase font-mono tracking-wider text-muted">Design Workspace</span>
          <div className="flex gap-1">
             <div className="w-3 h-3 rounded-full bg-primary" />
             <div className="w-3 h-3 rounded-full bg-secondary-accent bg-cyan-400" />
             <div className="w-3 h-3 rounded-full bg-[#111]" />
          </div>
        </div>

        {/* Prototype wireframes representation */}
        <div className="flex gap-3 mt-4 z-10 flex-1 items-center justify-center">
          <div className="w-32 h-28 bg-white border border-foreground/10 rounded-xl shadow-md p-2 flex flex-col gap-2 rotate-[-4deg]">
            <div className="w-10 h-2 bg-foreground/15 rounded-full" />
            <div className="w-full h-12 border border-dashed border-foreground/20 rounded flex items-center justify-center text-[8px] text-muted">Wireframe</div>
            <div className="w-full h-2 bg-primary rounded" />
          </div>
          <div className="w-32 h-28 bg-white border border-primary/20 rounded-xl shadow-xl p-2 flex flex-col gap-2 rotate-[4deg]">
            <div className="w-10 h-2 bg-foreground/15 rounded-full" />
            <div className="w-full h-12 bg-primary/5 border border-primary/10 rounded flex items-center justify-center text-[8px] text-primary font-bold">Visual</div>
            <div className="w-full h-2 bg-primary rounded" />
          </div>
        </div>

      </div>
    </div>
  );
}

// -----------------------------------------------------------------
// 6. Cloud & Backend ( Server infrastructure model )
// -----------------------------------------------------------------
function CloudBackendVisual() {
  return (
    <div className="w-full h-full flex items-center justify-center relative">
      <div className="relative w-[340px] h-[260px] glass rounded-3xl p-5 border border-foreground/5 shadow-2xl flex flex-col justify-between overflow-hidden">
        
        <div className="flex justify-between items-center z-10">
          <span className="text-[10px] uppercase font-mono tracking-wider text-muted">Cloud Cluster</span>
          <span className="px-2.5 py-0.5 bg-green-100 text-green-700 text-[8px] font-bold rounded-full">Secure</span>
        </div>

        {/* Stack of servers layout */}
        <div className="flex flex-col gap-3 my-auto z-10 items-center">
          {[1, 2, 3].map((server) => (
            <div 
              key={server}
              className="w-4/5 p-3 bg-zinc-950 rounded-xl border border-white/5 shadow-md flex justify-between items-center"
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] font-mono text-zinc-400">Node-0{server}</span>
              </div>
              <div className="flex gap-1">
                <div className="w-6 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-2/3" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-[8px] font-mono text-muted uppercase tracking-wider text-center z-10">
           AWS Cluster Operational
        </div>

      </div>
    </div>
  );
}
