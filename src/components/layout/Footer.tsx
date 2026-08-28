"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && /\S+@\S+\.\S+/.test(email)) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-background border-t border-foreground/5 py-24 px-6 overflow-hidden">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Logo & Tagline */}
          <div className="space-y-4">
            <Link href="/" className="text-xl font-heading font-bold tracking-tight text-foreground">
              KiRa
            </Link>
            <p className="text-sm text-muted leading-relaxed max-w-xs">
              A premium product engineering studio helping startups and companies build world-class digital products.
            </p>
            {/* Social Links */}
            <div className="flex gap-4 pt-2">
              <Link href="https://www.instagram.com/kiraofficialstudio?igsh=MXR2OXo0bmNyMHQyYg==" target="_blank" className="w-8 h-8 rounded-full border border-foreground/10 hover:border-primary hover:text-primary text-muted transition-colors flex items-center justify-center text-xs font-mono cursor-pointer">
                ig
              </Link>
              <Link href="https://www.linkedin.com/company/kira-studio-official/" target="_blank" className="w-8 h-8 rounded-full border border-foreground/10 hover:border-primary hover:text-primary text-muted transition-colors flex items-center justify-center text-xs font-mono cursor-pointer">
                in
              </Link>
              <a href="mailto:officialkirastudio@gmail.com" className="w-8 h-8 rounded-full border border-foreground/10 hover:border-primary hover:text-primary text-muted transition-colors flex items-center justify-center text-xs font-mono cursor-pointer">
                @
              </a>
              <a href="tel:7695924618" className="w-8 h-8 rounded-full border border-foreground/10 hover:border-primary hover:text-primary text-muted transition-colors flex items-center justify-center text-xs font-mono cursor-pointer">
                ph
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-xs uppercase font-mono tracking-widest text-foreground font-bold mb-6">Services</h4>
            <ul className="space-y-3">
              {[
                { name: "Web Applications", href: "#what-we-build" },
                { name: "Mobile Apps", href: "#what-we-build" },
                { name: "AI Solutions", href: "#what-we-build" },
                { name: "Automation Flows", href: "#what-we-build" },
                { name: "UI/UX Design", href: "#what-we-build" },
                { name: "Cloud Engineering", href: "#what-we-build" },
              ].map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="text-sm text-muted hover:text-primary transition-colors cursor-pointer">{item.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-xs uppercase font-mono tracking-widest text-foreground font-bold mb-6">Studio</h4>
            <ul className="space-y-3">
              {[
                { name: "Our Journey", href: "#journey" },
                { name: "Featured Work", href: "#what-we-build" },
                { name: "Why KiRa", href: "#why-kira" },
                { name: "FAQ", href: "#faq" },
                { name: "Inquire", href: "#build-with-kira" },
              ].map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="text-sm text-muted hover:text-primary transition-colors cursor-pointer">{item.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <div>
              <h4 className="text-xs uppercase font-mono tracking-widest text-foreground font-bold mb-4">Newsletter</h4>
              <p className="text-sm text-muted leading-relaxed">
                Stay updated with engineering insights and digital products crafted by our studio.
              </p>
            </div>
            
            {subscribed ? (
              <div className="space-y-3">
                <div className="text-xs font-bold text-green-600 font-mono">Subscription Confirmed!</div>
                <div className="p-3 bg-foreground/5 border border-foreground/10 rounded-lg">
                  <p className="text-sm text-foreground leading-relaxed mb-2">
                    Greetings from KiRa Studio! We&apos;d love for you to join our community.
                  </p>
                  <a 
                    href="https://whatsapp.com/channel/0029VbD4CtFHgZWlhTk3Wi25" 
                    target="_blank" 
                    className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
                  >
                    Follow our WhatsApp Channel →
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Your email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-10 px-3 flex-1 rounded-lg border border-foreground/10 bg-transparent text-xs text-foreground focus:outline-none focus:border-primary transition-all placeholder:text-muted/40"
                />
                <Button variant="primary" type="submit" className="h-10 px-4 text-xs rounded-lg">
                  Join
                </Button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-foreground/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted">
          <span>&copy; {new Date().getFullYear()} KiRa Studio. All rights reserved.</span>
          <div className="flex gap-6">
            <span className="hover:text-primary transition-colors cursor-pointer">Terms of Service</span>
            <span className="hover:text-primary transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-primary transition-colors cursor-pointer">Security Policy</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
