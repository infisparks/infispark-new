"use client";

import { motion } from "framer-motion";
import { Zap, Shield, Brain, Layout, MessageSquare, Cpu, ArrowRight } from "lucide-react";

interface Benefit {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  stat: string;
  statLabel: string;
}

const benefits: Benefit[] = [
  {
    icon: <Cpu size={20} />,
    title: "Bespoke Architecture",
    description:
      "Tailored code systems engineered for speed and stability. No templates, no bloat, just pure performance built for your operations.",
    color: "#6366F1",
    stat: "100%",
    statLabel: "Custom Code",
  },
  {
    icon: <Brain size={20} />,
    title: "AI-Powered Efficiency",
    description:
      "Integrate Large Language Models and voice processing engines directly into your workflows to automate report generation and data entry.",
    color: "#7C3AED",
    stat: "10×",
    statLabel: "Faster Tasks",
  },
  {
    icon: <Zap size={20} />,
    title: "High-Density Cloud",
    description:
      "Our server deployments on AWS/GCP ensure zero latency, high-volume database queries, and automatic backup architectures.",
    color: "#4F46E5",
    stat: "99.99%",
    statLabel: "Uptime SLA",
  },
  {
    icon: <Layout size={20} />,
    title: "User-Centric UX/UI",
    description:
      "Aesthetically stunning, modern, and response-driven layouts tailored for high employee adoption and customer conversion rates.",
    color: "#10B981",
    stat: "95%",
    statLabel: "User Adoption",
  },
  {
    icon: <MessageSquare size={20} />,
    title: "Omnichannel APIs",
    description:
      "Unify transactional notifications, billing updates, and support queues into WhatsApp, SMS, and email configurations.",
    color: "#0D9488",
    stat: "98%",
    statLabel: "Open Rates",
  },
  {
    icon: <Shield size={20} />,
    title: "Enterprise SLA",
    description:
      "Proactive monitoring, daily backups, code updates, and direct developer communication channels to keep your app secure.",
    color: "#D97706",
    stat: "24/7",
    statLabel: "Active Support",
  },
];

export default function WhyInfispark() {
  return (
    <section
      id="why-infispark"
      className="relative overflow-hidden border-b border-[#E5E7EB] bg-white py-14 sm:py-20"
    >
      <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-25" />

      <div className="container-main relative z-10">
        {/* Header */}
        <div className="mb-10 flex flex-col gap-4 sm:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <span className="section-badge">THE INFISPARK ADVANTAGE</span>
            <h2 className="mb-2.5 text-2xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
              Built for the New Era of{" "}
              <span className="gradient-text-teal">Enterprise Tech</span>
            </h2>
            <p className="text-sm font-medium text-[#6B7280] sm:text-base">
              Transform your business operations with custom software environments engineered for speed, data security, and seamless usability.
            </p>
          </div>

          <a
            href="#contact"
            aria-label="Talk to Sales"
            className="hidden md:inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#F5F6F8] px-5 py-2.5 text-xs font-bold text-[#0066FF] hover:border-[#0066FF] hover:bg-[#0066FF]/5 transition-all shrink-0"
          >
            Talk to Sales
            <ArrowRight size={14} strokeWidth={2.5} />
          </a>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
          {benefits.map((benefit, i) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="surface-card group relative overflow-hidden p-5 sm:p-6"
            >
              <div className="mb-4 flex items-center justify-between">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105"
                  style={{ background: `${benefit.color}14`, color: benefit.color }}
                >
                  {benefit.icon}
                </div>

                <div className="text-right">
                  <div
                    className="text-lg font-extrabold leading-none tracking-tight"
                    style={{ color: benefit.color }}
                  >
                    {benefit.stat}
                  </div>
                  <div className="mt-1 text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">
                    {benefit.statLabel}
                  </div>
                </div>
              </div>

              <h3 className="mb-1.5 text-base font-bold text-[#111827]">{benefit.title}</h3>
              <p className="text-[13px] leading-relaxed font-medium text-[#6B7280]">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
