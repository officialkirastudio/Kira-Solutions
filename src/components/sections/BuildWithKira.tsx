"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

interface FormState {
  name: string;
  company: string;
  email: string;
  projectType: string;
  timeline: string;
  description: string;
}

export function BuildWithKira() {
  const [form, setForm] = useState<FormState>({
    name: "",
    company: "",
    email: "",
    projectType: "",
    timeline: "",
    description: "",
  });

  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Partial<FormState> = {};
    if (!form.name.trim()) newErrors.name = "Name is required.";
    if (!form.company.trim()) newErrors.company = "Company is required.";
    if (!form.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!form.projectType.trim()) newErrors.projectType = "Project type is required.";
    if (!form.timeline) newErrors.timeline = "Please select a project timeline.";
    if (!form.description.trim()) newErrors.description = "Project description is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      const subject = encodeURIComponent(`New Project Inquiry from ${form.name} (${form.company})`);
      const body = encodeURIComponent(`Name: ${form.name}
Company: ${form.company}
Email: ${form.email}
Project Type: ${form.projectType}
Timeline: ${form.timeline}

Description:
${form.description}`);
      window.location.href = `mailto:officialkirastudio@gmail.com?subject=${subject}&body=${body}`;
      setIsSubmitted(true);
    }
  };

  return (
    <section id="build-with-kira" className="bg-background py-32 px-6 overflow-hidden">
      <div className="container mx-auto max-w-4xl bg-white border border-foreground/5 rounded-[2.5rem] p-8 md:p-16 shadow-[0_15px_50px_rgba(0,0,0,0.02)]">
        
        {/* Title */}
        <div className="mb-16 text-center max-w-xl mx-auto space-y-4">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary font-mono bg-primary/5 px-3 py-1 rounded-full w-fit">
            Inquiry
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-black tracking-tight text-foreground leading-tight">
            Build Something Extraordinary.
          </h2>
          <p className="text-base text-muted leading-relaxed">
            Ready to transform your vision into a world-class digital product? Tell us about your project goals, and we&apos;ll connect.
          </p>
        </div>

        {isSubmitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12 space-y-6"
          >
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto text-green-600 shadow-md">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
            </div>
            <div>
              <h3 className="text-2xl font-heading font-black text-foreground mb-2">Thank You!</h3>
              <p className="text-muted">Your project inquiry has been received. Our studio team will review and connect with you shortly.</p>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Input Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Name */}
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase font-mono tracking-wider font-bold text-foreground">Your Name</label>
                <input
                  type="text"
                  placeholder="e.g. John Doe"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="h-14 lg:h-12 px-4 rounded-xl border border-foreground/10 bg-transparent text-base lg:text-sm text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-muted/50"
                />
                {errors.name && <span className="text-xs text-red-500 font-mono mt-1">{errors.name}</span>}
              </div>

              {/* Company */}
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase font-mono tracking-wider font-bold text-foreground">Company Name</label>
                <input
                  type="text"
                  placeholder="e.g. Acme Studio"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="h-14 lg:h-12 px-4 rounded-xl border border-foreground/10 bg-transparent text-base lg:text-sm text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-muted/50"
                />
                {errors.company && <span className="text-xs text-red-500 font-mono mt-1">{errors.company}</span>}
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase font-mono tracking-wider font-bold text-foreground">Email Address</label>
                <input
                  type="email"
                  placeholder="e.g. hello@company.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="h-14 lg:h-12 px-4 rounded-xl border border-foreground/10 bg-transparent text-base lg:text-sm text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-muted/50"
                />
                {errors.email && <span className="text-xs text-red-500 font-mono mt-1">{errors.email}</span>}
              </div>

              {/* Project Type */}
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase font-mono tracking-wider font-bold text-foreground">Project Type</label>
                <input
                  type="text"
                  placeholder="e.g. Mobile App, Website Redesign..."
                  value={form.projectType}
                  onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                  className="h-14 lg:h-12 px-4 rounded-xl border border-foreground/10 bg-transparent text-base lg:text-sm text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-muted/50"
                />
                {errors.projectType && <span className="text-xs text-red-500 font-mono mt-1">{errors.projectType}</span>}
              </div>

              {/* Timeline */}
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase font-mono tracking-wider font-bold text-foreground">Timeline</label>
                <select
                  value={form.timeline}
                  onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                  className="h-14 lg:h-12 px-4 rounded-xl border border-foreground/10 bg-white text-base lg:text-sm text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                >
                  <option value="">Select project timeline...</option>
                  <option value="1m">&lt; 1 month</option>
                  <option value="1-3m">1 – 3 months</option>
                  <option value="3-6m">3 – 6 months</option>
                  <option value="ongoing">Long-term ongoing</option>
                </select>
                {errors.timeline && <span className="text-xs text-red-500 font-mono mt-1">{errors.timeline}</span>}
              </div>

            </div>

            {/* Project Description */}
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase font-mono tracking-wider font-bold text-foreground">Project Description</label>
              <textarea
                rows={5}
                placeholder="Describe your project, objectives, target audience, and engineering challenges..."
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="p-4 rounded-xl border border-foreground/10 bg-transparent text-base lg:text-sm text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-muted/50 resize-none"
              />
              {errors.description && <span className="text-xs text-red-500 font-mono mt-1">{errors.description}</span>}
            </div>

            {/* Submit Button */}
            <Button
              variant="primary"
              type="submit"
              className="w-full h-14 lg:h-12 rounded-xl text-base lg:text-sm shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all flex items-center justify-center gap-2 group"
            >
              Submit Inquiry
            </Button>

          </form>
        )}

      </div>
    </section>
  );
}
