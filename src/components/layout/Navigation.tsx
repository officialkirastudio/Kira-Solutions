"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";

const navLinks = [
  { name: "Home", href: "/#home" },
  { name: "Journey", href: "/#journey" },
  { name: "What We Build", href: "/#what-we-build" },
  { name: "Why KiRa", href: "/#why-kira" },
  { name: "FAQ", href: "/#faq" },
  { name: "Learn with KiRa", href: "/learn" },
];

export function Navigation() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState("home");
  const [scrolled, setScrolled] = React.useState(false);
  const router = useRouter();
  const pathname = usePathname();

  // Track scroll for glass background and active section
  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // IntersectionObserver to detect active section
  React.useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = navLinks
      .filter(l => l.href.startsWith("/#"))
      .map((l) => l.href.replace("/#", ""));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { threshold: 0.3, rootMargin: "-80px 0px 0px 0px" }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [pathname]);

  const scrollTo = (href: string) => {
    setIsOpen(false);

    if (href.startsWith("/#")) {
      if (pathname !== "/") {
        router.push(href);
        return;
      }
      
      const id = href.replace("/#", "");
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(href);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-background/85 backdrop-blur-xl border-b border-foreground/5 shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto max-w-7xl px-6 flex items-center justify-between h-16">
          
          {/* Logo */}
          <button
            onClick={() => scrollTo("/#home")}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md flex items-center justify-center transition-transform hover:scale-[1.02]"
            aria-label="KiRa home"
          >
            <Image 
              src="/logo.png" 
              alt="KiRa Logo" 
              width={100} 
              height={32} 
              className="h-8 w-auto object-contain"
              priority
            />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" role="navigation" aria-label="Main navigation">
            {navLinks.map((link) => {
              const id = link.href.replace("/#", "").replace("/", "");
              const isActive = 
                (pathname === "/" && activeSection === id && link.href.startsWith("/#")) ||
                (pathname === link.href);
              
              return (
                <button
                  key={link.name}
                  onClick={() => scrollTo(link.href)}
                  className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isActive
                      ? "text-primary bg-primary/5"
                      : "text-foreground/60 hover:text-foreground hover:bg-foreground/5"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-primary/8 border border-primary/10"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <Button
              variant="primary"
              className="text-sm rounded-full shadow-md shadow-primary/20"
              onClick={() => scrollTo("/#build-with-kira")}
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden p-2 rounded-lg text-foreground hover:bg-foreground/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 lg:hidden bg-background/80 backdrop-blur-3xl flex flex-col"
          >
            <div className="flex-1 flex flex-col items-center justify-center gap-2 pt-16">
              {navLinks.map((link, i) => {
                const id = link.href.replace("/#", "").replace("/", "");
                const isActive = 
                  (pathname === "/" && activeSection === id && link.href.startsWith("/#")) ||
                  (pathname === link.href);

                return (
                  <motion.button
                    key={link.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.5, delay: i * 0.05 + 0.1, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => scrollTo(link.href)}
                    className={`text-3xl sm:text-4xl font-heading font-black tracking-tight py-4 px-8 rounded-3xl w-full text-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isActive
                        ? "text-primary bg-primary/10"
                        : "text-foreground/80 hover:text-foreground active:scale-95"
                    }`}
                  >
                    {link.name}
                  </motion.button>
                );
              })}
            </div>

            <div className="p-8">
              <Button
                variant="primary"
                className="w-full rounded-2xl py-4 text-base"
                onClick={() => scrollTo("/#build-with-kira")}
              >
                Get Started
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
