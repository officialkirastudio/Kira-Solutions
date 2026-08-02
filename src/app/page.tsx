import { Navigation } from "@/components/layout/Navigation";
import { Intro } from "@/components/animations/Intro";
import { Hero } from "@/components/sections/Hero";
import { TheJourney } from "@/components/sections/TheJourney";
import { WhatWeBuild } from "@/components/sections/WhatWeBuild";
import { WhyKira } from "@/components/sections/WhyKira";
import { FAQ } from "@/components/sections/FAQ";
import { BuildWithKira } from "@/components/sections/BuildWithKira";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Intro />
      <Navigation />
      <main className="flex min-h-screen flex-col">
        {/* Hero Section */}
        <Hero />

        {/* The Journey Section */}
        <TheJourney />

        {/* What We Build Showcase Section */}
        <WhatWeBuild />

        {/* Why KiRa Content Blocks */}
        <WhyKira />

        {/* FAQ Accordion */}
        <FAQ />

        {/* Project Inquiry Experience */}
        <BuildWithKira />
      </main>
      <Footer />
    </>
  );
}
