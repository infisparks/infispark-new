"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Fingerprint,
  Clock,
  Activity,
  TrendingUp,
  Users,
  Star,
  Zap,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";

interface HeroSectionProps {
  onBookDemo: () => void;
}

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const TICKER_ITEMS = [
  "Custom Web Platforms",
  "Enterprise Software",
  "Cross-Platform Mobile Apps",
  "AI Workflow Integrations",
  "Pathology Lab Automations",
  "E-commerce Storefronts",
  "OTT Streaming Platforms",
  "WhatsApp Business APIs",
  "SaaS Cloud Architecture",
  "Dedicated 24/7 Support",
];

export default function HeroSection({ onBookDemo }: HeroSectionProps) {
  return (
    <>
      {/* ── CLEAN CENTERED DARK HERO SECTION (No Cards, No Images) ── */}
      <section
        id="hero"
        className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[#060B16] pt-[96px] pb-10 text-white sm:pt-32 sm:pb-16 lg:min-h-[92vh] lg:pt-36 lg:pb-20"
      >
        {/* Architectural Hairline Grid */}
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 75% 65% at 50% 35%, #000 30%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 65% at 50% 35%, #000 30%, transparent 100%)",
          }}
        />

        {/* Top Electric-Blue Spotlight */}
        <div
          className="pointer-events-none absolute -top-32 left-1/2 h-[460px] w-[820px] -translate-x-1/2 rounded-full blur-[120px] opacity-35"
          style={{
            background: "radial-gradient(ellipse at center, #0066FF 0%, #00A3FF 45%, transparent 75%)",
          }}
        />

        {/* Subtle Glowing Horizon Line at Bottom */}
        <div
          className="pointer-events-none absolute bottom-0 left-1/2 h-px w-[85%] max-w-4xl -translate-x-1/2"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(0, 163, 255, 0.5) 50%, transparent 100%)",
          }}
        />

        <div className="container-main relative z-10 flex flex-col items-center text-center">
          {/* Location & Specialty Pill */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 backdrop-blur-md sm:mb-7"
          >
            <span className="h-2 w-2 rounded-full bg-[#00A3FF] shadow-[0_0_10px_#00A3FF]" />
            <span className="text-[11px] sm:text-xs font-semibold tracking-wide text-sky-200">
              Mumbai&apos;s Custom Software &amp; AI Agency · BKC
            </span>
          </motion.div>

          {/* Monumental Centered Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.05 }}
            className="mx-auto mb-4 max-w-4xl text-[2.1rem] font-bold leading-[1.06] tracking-[-0.035em] text-white sm:mb-6 sm:text-6xl lg:text-[4.25rem]"
          >
            Software Engineered in Mumbai{" "}
            <span
              className="block sm:inline"
              style={{
                background: "linear-gradient(135deg, #38BDF8 0%, #00A3FF 45%, #3B82F6 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              for Global Scale.
            </span>
          </motion.h1>

          {/* Clean Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
            className="mx-auto mb-7 max-w-2xl text-[14px] leading-relaxed font-normal text-slate-300 sm:mb-9 sm:text-lg"
          >
            We design and ship bespoke web platforms, cross-platform mobile apps, and AI-powered automation systems — built from scratch with 100% code ownership.
          </motion.p>

          {/* Centered Dual CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.16 }}
            className="flex w-full max-w-md flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center"
          >
            <button
              type="button"
              onClick={onBookDemo}
              aria-label="Start Your Project"
              className="glow-btn-primary inline-flex w-full sm:w-auto items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white border-0 cursor-pointer"
            >
              <Zap size={16} strokeWidth={2.5} />
              Start Your Project
              <ArrowRight size={16} strokeWidth={2.5} />
            </button>

            <Link
              href="/services"
              aria-label="Explore Solutions"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-[10px] border border-white/15 bg-white/[0.06] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md hover:border-[#00A3FF]/60 hover:bg-white/[0.1] transition-all"
            >
              Explore Solutions
              <ArrowUpRight size={16} />
            </Link>
          </motion.div>

          {/* Minimal Trust Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.22 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:mt-8"
          >
            {[
              "100% Custom Code",
              "Zero Vendor Lock-in",
              "4–8 Weeks Delivery",
              "24/7 Enterprise SLA",
            ].map((item) => (
              <div key={item} className="flex items-center gap-1.5">
                <CheckCircle2 size={14} strokeWidth={2.3} className="text-[#00A3FF] shrink-0" />
                <span className="text-xs sm:text-[13px] font-medium text-slate-300">{item}</span>
              </div>
            ))}
          </motion.div>

          {/* Clean Hairline Metrics Strip */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.28 }}
            className="mt-8 grid w-full max-w-2xl grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:mt-12 sm:grid-cols-4 sm:gap-8 sm:pt-8"
          >
            {[
              { value: "25+", label: "Enterprise Clients" },
              { value: "99.99%", label: "Uptime SLA" },
              { value: "100%", label: "Code Ownership" },
              { value: "5.0 ★", label: "Client Rating" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-xl sm:text-2xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="mt-0.5 text-[11px] sm:text-xs font-medium text-slate-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── SCROLLING CAPABILITIES TICKER ── */}
      <div
        className="relative z-10 overflow-hidden border-y border-white/10 py-2.5"
        style={{ background: "linear-gradient(90deg, #060B16 0%, #003B99 50%, #060B16 100%)" }}
      >
        <div className="ticker-track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <div key={i} className="flex items-center gap-4 pr-10 whitespace-nowrap">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-white/85">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#00A3FF] shrink-0" />
            </div>
          ))}
        </div>
      </div>

      {/* ── CORE ARCHITECTURE PILLARS ── */}
      <section className="relative z-10 border-b border-[#E5E7EB] bg-white py-14 sm:py-20">
        <div className="container-main">
          <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
            <span className="section-badge">
              <Cpu size={12} />
              WHY CHOOSE INFISPARK
            </span>
            <h2 className="mb-3 text-2xl font-bold tracking-tight text-[#0A1628] sm:text-4xl">
              Tailored Architecture for{" "}
              <span className="gradient-text-teal">High-Growth Enterprises</span>
            </h2>
            <p className="text-sm font-medium text-[#6B7280] sm:text-base">
              A seamless digital ecosystem where custom engineering, AI automation, and business velocity converge.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
            <MetricCard
              icon={<ShieldCheck size={18} strokeWidth={2} />}
              title="Custom Platform Design"
              desc="High-performance web and cloud platforms engineered for scale, reliability, and security."
              color="#0066FF"
            />
            <MetricCard
              icon={<Fingerprint size={18} strokeWidth={2} />}
              title="AI Workflows & LLMs"
              desc="Automate content generation, data extraction, and repetitive tasks with direct AI integrations."
              color="#00A3FF"
            />
            <MetricCard
              icon={<Clock size={18} strokeWidth={2} />}
              title="API-Driven Architecture"
              desc="Unify notifications, transaction queues, and CRM data using secure REST and WhatsApp APIs."
              color="#0284C7"
            />
            <MetricCard
              icon={<Activity size={18} strokeWidth={2} />}
              title="Dedicated Live Support"
              desc="Round-the-clock systems uptime, proactive patching, and instant developer messaging access."
              color="#10B981"
            />
          </div>

          {/* KPI Strip */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 rounded-2xl border border-[#E5E7EB] bg-[#F5F6F8] px-5 py-4">
            {[
              { icon: <TrendingUp size={15} />, label: "Avg. 10× faster tasks", color: "#0066FF" },
              { icon: <Users size={15} />, label: "25+ satisfied clients", color: "#00A3FF" },
              { icon: <Activity size={15} />, label: "99.99% uptime SLA", color: "#10B981" },
              { icon: <Star size={15} />, label: "5.0 rating · 100% custom", color: "#D97706" },
            ].map((kpi) => (
              <div key={kpi.label} className="flex items-center gap-2">
                <span style={{ color: kpi.color }}>{kpi.icon}</span>
                <span className="text-xs font-semibold text-[#374151] sm:text-[13px]">
                  {kpi.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function MetricCard({
  icon,
  title,
  desc,
  color,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  color: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.45, ease: EASE }}
      className="surface-card group relative flex flex-col gap-3.5 p-5 sm:p-6"
    >
      <div
        className="flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105"
        style={{ background: `${color}14`, color }}
      >
        {icon}
      </div>
      <div>
        <h3 className="mb-1.5 text-[15px] font-bold text-[#0A1628]">{title}</h3>
        <p className="text-[13px] leading-relaxed font-medium text-[#6B7280]">{desc}</p>
      </div>
    </motion.div>
  );
}
