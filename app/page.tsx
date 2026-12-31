"use client";

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import SolutionsShowcase from "./components/SolutionsShowcase";
import { Clients, Work } from "./components/Work";
import Healthcare from "./components/Healthcare";
import Awards from "./components/Awards";
import Technology from "./components/Technology";
import FoundersSection from "./components/FoundersSection";
import ContactFooter from "./components/ContactFooter";
import GoToTop from "./components/GoToTop";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="spark">
        <HeroSection />
        <Clients />
        <SolutionsShowcase />
        <Work />
        <Healthcare />
        <Technology />
        <Awards />
        <FoundersSection />
      </main>
      <ContactFooter />
      <GoToTop />
    </>
  );
}
