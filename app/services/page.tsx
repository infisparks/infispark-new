"use client";

import Navbar from "../components/Navbar";
import ContactFooter from "../components/ContactFooter";
import GoToTop from "../components/GoToTop";
import SolutionsShowcase from "../components/SolutionsShowcase";
export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="spark subpage">
        <SolutionsShowcase full />
      </main>
      <ContactFooter />
      <GoToTop />
    </>
  );
}
