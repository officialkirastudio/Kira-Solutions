import { Metadata } from "next";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { LearnHero } from "@/components/learn/LearnHero";
import { InternshipSection } from "@/components/learn/InternshipSection";
import { CourseSection } from "@/components/learn/CourseSection";
import { LearningProcess } from "@/components/learn/LearningProcess";
import { CertificateShowcase } from "@/components/learn/CertificateShowcase";
import { LearnCTA } from "@/components/learn/LearnCTA";

export const metadata: Metadata = {
  title: "KiRa Learn | Practical Technology Courses & Internships",
  description: "Learn modern tools, build real projects, and develop industry-ready skills with KiRa's technology programs and structured internships.",
};

export default function LearnPage() {
  return (
    <>
      <Navigation />
      <main className="flex min-h-screen flex-col">
        <LearnHero />
        <CourseSection />
        <InternshipSection />
        <LearningProcess />
        <CertificateShowcase />
        <LearnCTA />
      </main>
      <Footer />
    </>
  );
}
