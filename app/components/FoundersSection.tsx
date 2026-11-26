"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Brain,
  Code2,
  Database,
  Workflow,
  Megaphone,
  TrendingUp,
  Target,
  Palette,
  Quote,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

interface ExpertiseItem {
  label: string;
  icon: React.ReactNode;
}

interface Founder {
  name: string;
  role: string;
  image: string;
  quote: string;
  expertise: ExpertiseItem[];
}

const founders: Founder[] = [
  {
    name: "Shaikh Mudassir",
    role: "Founder & Head of Technology & Engineering",
    image: "/founder/ShaikhMudassir.png",
    quote:
      "Modern marketing is nothing without rock-solid tech infrastructure. We build high-converting software ecosystems — from custom CRMs and ERPs to intelligent AI automations and robust APIs that turn data into automated business revenue.",
    expertise: [
      { label: "AI & Automations", icon: <Brain size={14} /> },
      { label: "Software & Web Apps", icon: <Code2 size={14} /> },
      { label: "Custom CRMs & ERPs", icon: <Database size={14} /> },
      { label: "APIs & Integrations", icon: <Workflow size={14} /> },
    ],
  },
  {
    name: "Moin Zariwala",
    role: "Founder & Head of Marketing Strategy",
    image: "/founder/moinzariwala.png",
    quote:
      "Scaling brands requires an obsession with market psychology, omni-channel acquisition, and bulletproof campaign execution. We ensure every campaign reaches the exact target audience with messaging that converts immediately.",
    expertise: [
      { label: "Omni-Channel Marketing", icon: <Megaphone size={14} /> },
      { label: "Brand Positioning & Scaling", icon: <TrendingUp size={14} /> },
      { label: "Lead Generation & CRO", icon: <Target size={14} /> },
      { label: "Creative Campaigns", icon: <Palette size={14} /> },
    ],
  },
];

export default function FoundersSection() {
  return (
    <section
      id="founders"
      className="relative overflow-hidden border-b border-[#E5E7EB] bg-[#F5F6F8] py-14 sm:py-20"
    >
      <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-25" />

      <div className="container-main relative z-10">
        {/* Section Header */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <span className="section-badge">
            <ShieldCheck size={12} strokeWidth={2.5} />
            EXECUTIVE LEADERSHIP
          </span>

          <h2 className="mb-3 text-2xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
            Architected by Engineering.{" "}
            <span className="gradient-text-teal">Scaled by Strategy.</span>
          </h2>

          <p className="text-sm font-medium text-[#6B7280] sm:text-base">
            Meet the founders bridging deep technical architecture and market-tested growth acquisition to deliver unmatched ROI for our enterprise partners.
          </p>
        </div>

        {/* Founders Cards Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-7">
          {founders.map((founder, index) => (
            <motion.article
              key={founder.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="surface-card flex flex-col p-5 sm:p-7"
            >
              {/* Profile Header */}
              <div className="mb-5 flex items-center gap-4">
                <div className="relative h-16 w-16 sm:h-[76px] sm:w-[76px] shrink-0 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F5F6F8]">
                  <Image
                    src={founder.image}
                    alt={founder.name}
                    fill
                    sizes="76px"
                    className="object-cover"
                    priority
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex items-center gap-1.5">
                    <h3 className="truncate text-lg font-bold text-[#111827] sm:text-xl">
                      {founder.name}
                    </h3>
                    <CheckCircle2
                      size={16}
                      className="shrink-0 text-[#0066FF]"
                      aria-label="Verified Founder"
                    />
                  </div>

                  <span className="inline-block rounded-md border border-[#0066FF]/20 bg-[#0066FF]/[0.07] px-2.5 py-1 text-[11.5px] font-semibold text-[#0052CC] leading-snug">
                    {founder.role}
                  </span>
                </div>
              </div>

              {/* Quote Block */}
              <div className="mb-5 flex flex-1 flex-col justify-center rounded-xl border border-[#E5E7EB] border-l-[3px] border-l-[#0066FF] bg-[#F5F6F8]/80 p-4">
                <Quote
                  size={16}
                  className="mb-1.5 text-[#00A3FF] opacity-90"
                  style={{ transform: "scaleX(-1)" }}
                />
                <p className="text-[13.5px] italic leading-relaxed text-[#374151]">
                  “{founder.quote}”
                </p>
              </div>

              {/* Core Domain Expertise */}
              <div>
                <div className="mb-2.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
                  <Sparkles size={13} className="text-[#0066FF]" />
                  <span>Core Domain Expertise</span>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {founder.expertise.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-2.5 rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs font-semibold text-[#1F2937] transition-colors hover:border-[#0066FF]/35 hover:bg-[#0066FF]/[0.04]"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#0066FF]/10 text-[#0066FF]">
                        {item.icon}
                      </span>
                      <span className="truncate">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
