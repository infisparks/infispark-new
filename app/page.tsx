"use client";

import { useState } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import SolutionsShowcase from "./components/SolutionsShowcase";
import WhyInfispark from "./components/WhyInfispark";
import FoundersSection from "./components/FoundersSection";
import ContactFooter from "./components/ContactFooter";
import BookDemoModal from "./components/BookDemoModal";
import GoToTop from "./components/GoToTop";

export default function Home() {
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <>
      <Navbar onBookDemo={() => setDemoOpen(true)} />
      <main>
        <HeroSection onBookDemo={() => setDemoOpen(true)} />
        <SolutionsShowcase onBookDemo={() => setDemoOpen(true)} />
        <WhyInfispark />
        <FoundersSection />
        <ContactFooter />
        
        {/* Accessible Semantic SEO Section */}
        <section className="sr-only" aria-label="Mumbai Software Agency Overview">
          <h2>Best Custom Software Development &amp; AI Agency in Mumbai, India</h2>
          <p>
            INFISPARK TECHNOLOGIES LLP is a leading custom software agency in BKC, Bandra, Mumbai providing bespoke web development, mobile app engineering, e-commerce platforms, hospital &amp; pathology lab software, and AI workflow automation for enterprises across Mumbai and India.
          </p>
          <ul>
            <li>Custom Software Development Company in Mumbai</li>
            <li>Enterprise Web &amp; Mobile App Engineers in BKC Bandra</li>
            <li>E-commerce Storefront &amp; SaaS Architectures</li>
            <li>AI Integrations &amp; WhatsApp Business API Automation</li>
          </ul>
        </section>
      </main>
      <BookDemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
      <GoToTop />
    </>
  );
}
