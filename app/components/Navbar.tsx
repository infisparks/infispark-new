"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, Phone, Sparkles } from "lucide-react";
import Link from "next/link";

interface NavbarProps {
  onBookDemo: () => void;
}

const navLinks = [
  { title: "Home", href: "/" },
  { title: "Solutions", href: "/#solutions" },
  { title: "Services", href: "/services" },
  { title: "Why Infispark", href: "/#why-infispark" },
  { title: "Founders", href: "/#founders" },
  { title: "Contact", href: "/#contact" },
];

export default function Navbar({ onBookDemo }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 16);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Announcement Bar (Logo Navy -> Electric Blue) */}
      <div
        className="relative z-50 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 px-3 py-1.5 text-center text-[11px] sm:text-xs font-medium text-white"
        style={{
          background: "linear-gradient(90deg, #0A1628 0%, #0052CC 52%, #0077FF 100%)",
        }}
      >
        <span className="inline-flex items-center gap-1 rounded bg-white/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sky-200">
          <Sparkles size={10} />
          New
        </span>
        <span className="text-white/95">Enterprise AI integrations now live</span>
        <Link
          href="/services/ai-custom-software"
          className="font-semibold text-sky-200 underline underline-offset-2 hover:text-white transition-colors"
        >
          Explore →
        </Link>
      </div>

      {/* Main Nav */}
      <nav
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-xl border-b border-[#E5E7EB] shadow-[0_4px_20px_-4px_rgba(0,102,255,0.08)] py-2"
            : "bg-white/88 backdrop-blur-lg border-b border-[#E5E7EB]/60 py-2.5"
        }`}
      >
        <div className="container-main flex items-center justify-between gap-4">
          {/* Transparent New Logo */}
          <Link href="/" className="shrink-0 focus:outline-none" aria-label="Infispark Home">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="relative h-8 w-[134px] sm:h-9 sm:w-[152px]"
            >
              <Image
                src="/newlogo-clean.png"
                alt="Infispark — Innovate, Automate, Grow"
                fill
                sizes="152px"
                style={{ objectFit: "contain", objectPosition: "left" }}
                priority
              />
            </motion.div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-7">
            <div className="flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.title}
                  href={link.href}
                  aria-label={link.title}
                  className="nav-link relative py-1 text-[13.5px] font-semibold text-[#374151] hover:text-[#0066FF] transition-colors"
                >
                  {link.title}
                  <span className="nav-link-underline" />
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <a
                href="tel:+919958399157"
                aria-label="Call Infispark at +91 99583 99157"
                className="hidden xl:inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/20 bg-emerald-500/[0.06] px-3 py-2 text-xs font-semibold text-emerald-600 hover:bg-emerald-500/10 transition-colors"
              >
                <Phone size={13} strokeWidth={2.4} />
                +91 99583 99157
              </a>

              <button
                type="button"
                onClick={onBookDemo}
                aria-label="Request a Quote"
                className="glow-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-[13px] text-white cursor-pointer border-0"
              >
                Request a Quote
                <ArrowUpRight size={14} strokeWidth={2.5} />
              </button>
            </div>
          </div>

          {/* Mobile Action + Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={onBookDemo}
              className="hidden sm:inline-flex glow-btn-primary items-center gap-1 px-3 py-1.5 text-xs text-white border-0 cursor-pointer"
            >
              Get Quote
              <ArrowUpRight size={13} strokeWidth={2.5} />
            </button>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[#0A1628] shadow-xs hover:border-[#0066FF] hover:text-[#0066FF] transition-colors cursor-pointer"
            >
              {isOpen ? <X size={20} strokeWidth={2.2} /> : <Menu size={20} strokeWidth={2.2} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 top-[88px] z-40 bg-slate-900/40 backdrop-blur-xs lg:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="fixed left-0 right-0 z-50 border-b border-[#E5E7EB] bg-white/98 backdrop-blur-xl shadow-xl lg:hidden max-h-[calc(100dvh-88px)] overflow-y-auto"
            >
              <div className="container-main flex flex-col gap-1.5 py-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.title}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between rounded-xl px-3.5 py-3 text-[15px] font-semibold text-[#0A1628] hover:bg-[#F5F6F8] hover:text-[#0066FF] transition-colors"
                  >
                    <span>{link.title}</span>
                    <ArrowUpRight size={15} className="text-[#9CA3AF]" />
                  </Link>
                ))}

                <div className="my-2 h-px bg-[#E5E7EB]" />

                <a
                  href="tel:+919958399157"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] px-4 py-3 text-sm font-semibold text-emerald-700"
                >
                  <Phone size={15} />
                  Call +91 99583 99157
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    onBookDemo();
                  }}
                  className="glow-btn-primary mt-1 flex w-full items-center justify-center gap-2 py-3.5 text-sm font-semibold text-white border-0 cursor-pointer"
                >
                  Request a Free Quote
                  <ArrowUpRight size={16} strokeWidth={2.5} />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
