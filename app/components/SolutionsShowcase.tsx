"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Check, Layers } from "lucide-react";
import { services } from "../constants/servicesData";

interface SolutionsShowcaseProps {
  onBookDemo: () => void;
}

type CategoryKey = "all" | "ai" | "healthcare" | "platforms";

const CATEGORIES: { key: CategoryKey; label: string }[] = [
  { key: "all", label: "All Solutions" },
  { key: "ai", label: "AI & Messaging" },
  { key: "healthcare", label: "Healthcare & Labs" },
  { key: "platforms", label: "Web, Mobile & OTT" },
];

const SLUG_CATEGORY: Record<string, CategoryKey> = {
  "ai-custom-software": "ai",
  "whatsapp-api-integration": "ai",
  "support-and-maintenance": "ai",
  "hospital-management-software": "healthcare",
  "lab-management-software": "healthcare",
  "ecommerce-software": "platforms",
  "mobile-app-development": "platforms",
  "ott-platform-development": "platforms",
};

export default function SolutionsShowcase({ onBookDemo }: SolutionsShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("all");

  const filteredServices =
    activeCategory === "all"
      ? services
      : services.filter((s) => SLUG_CATEGORY[s.slug] === activeCategory);

  return (
    <section
      id="solutions"
      className="relative border-b border-[#E5E7EB] bg-[#F5F6F8] py-14 sm:py-20"
    >
      <div className="container-main">
        {/* Header + Filter Bar */}
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between sm:mb-12">
          <div className="max-w-xl">
            <span className="section-badge">
              <Layers size={12} />
              OUR SOLUTIONS
            </span>
            <h2 className="mb-2.5 text-2xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
              Specialized Software{" "}
              <span className="gradient-text-teal">Built to Scale</span>
            </h2>
            <p className="text-sm font-medium text-[#6B7280] sm:text-base">
              Explore our production-tested platforms across healthcare, e-commerce, AI automation, and mobile apps.
            </p>
          </div>

          {/* Category Filter Pills — scrollable on narrow mobile */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setActiveCategory(cat.key)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-[#0066FF] text-white border border-[#0066FF] shadow-xs"
                      : "bg-white text-[#4B5563] border border-[#E5E7EB] hover:border-[#0066FF] hover:text-[#0066FF]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
          {filteredServices.map((service, index) => (
            <motion.article
              key={service.slug}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              className="surface-card flex flex-col justify-between p-5"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 border border-indigo-100">
                    {service.icon}
                  </div>
                  <Link
                    href={`/services/${service.slug}`}
                    aria-label={`View ${service.title}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5E7EB] text-[#6B7280] hover:border-indigo-300 hover:text-[#4F46E5] transition-colors"
                  >
                    <ArrowRight size={14} />
                  </Link>
                </div>

                <h3 className="mb-2 text-base font-bold text-[#111827] leading-snug">
                  {service.title}
                </h3>
                <p className="mb-4 text-[13px] leading-relaxed font-medium text-[#6B7280] line-clamp-3">
                  {service.description}
                </p>

                <ul className="mb-5 space-y-1.5">
                  {service.features.slice(0, 3).map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2 text-xs font-medium text-[#374151]"
                    >
                      <Check size={13} className="text-emerald-500 shrink-0" />
                      <span className="truncate">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between border-t border-[#E5E7EB] pt-3.5">
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#0066FF] hover:text-[#0052CC]"
                >
                  View Details
                  <ArrowRight size={13} />
                </Link>
                <button
                  type="button"
                  onClick={onBookDemo}
                  className="text-xs font-semibold text-[#6B7280] hover:text-[#111827] bg-transparent border-0 cursor-pointer"
                >
                  Get Quote
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/services"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-[10px] border border-[#E5E7EB] bg-white px-6 py-3 text-sm font-semibold text-[#111827] shadow-xs hover:border-indigo-300 hover:text-[#4F46E5] transition-all"
          >
            View All 8 Solutions
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
