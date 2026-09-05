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
  primaryDomain: string;
  expertise: ExpertiseItem[];
}

const founders: Founder[] = [
  {
    name: "Shaikh Mudassir",
    role: "Founder & Head of Technology & Engineering",
    primaryDomain: "Tech & Architecture",
    image: "/founder/ShaikhMudassir.png",
    quote:
      "Modern marketing is nothing without rock-solid tech infrastructure. We build high-converting software ecosystems — from custom CRMs and ERPs to intelligent AI automations and robust APIs that turn data into automated business revenue.",
    expertise: [
      {
        label: "AI & Automations",
        icon: <Brain size={14} />,
      },
      {
        label: "Software & Web Apps",
        icon: <Code2 size={14} />,
      },
      {
        label: "Custom CRMs & ERPs",
        icon: <Database size={14} />,
      },
      {
        label: "APIs & Integrations",
        icon: <Workflow size={14} />,
      },
    ],
  },
  {
    name: "Moin Zariwala",
    role: "Founder & Head of Marketing Strategy",
    primaryDomain: "Marketing & Growth",
    image: "/founder/moinzariwala.png",
    quote:
      "Scaling brands requires an obsession with market psychology, omni-channel acquisition, and bulletproof campaign execution. We ensure every campaign reaches the exact target audience with messaging that converts immediately.",
    expertise: [
      {
        label: "Omni-Channel Marketing",
        icon: <Megaphone size={14} />,
      },
      {
        label: "Brand Positioning & Scaling",
        icon: <TrendingUp size={14} />,
      },
      {
        label: "Lead Generation & CRO",
        icon: <Target size={14} />,
      },
      {
        label: "Creative Campaigns",
        icon: <Palette size={14} />,
      },
    ],
  },
];

export default function FoundersSection() {
  return (
    <section
      id="founders"
      style={{
        position: "relative",
        padding: "clamp(56px, 8vw, 88px) 0",
        background: "linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 50%, #F5F6F8 100%)",
        borderTop: "1px solid #E5E7EB",
        borderBottom: "1px solid #E5E7EB",
        overflow: "hidden",
      }}
    >
      {/* Background Accent Grids */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.25,
          pointerEvents: "none",
        }}
        className="bg-dot-grid"
      />
      
      {/* Subtle Ambient Glow */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "50%",
          transform: "translateX(-50%)",
          width: 600,
          height: 300,
          borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(99,102,241,0.06) 0%, transparent 70%)",
          filter: "blur(50px)",
          pointerEvents: "none",
        }}
      />

      <div className="container-main" style={{ position: "relative", zIndex: 1 }}>
        {/* Section Header */}
        <div style={{ textAlign: "center", maxWidth: 680, margin: "0 auto clamp(36px, 5vw, 56px)" }}>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="section-badge"
          >
            <ShieldCheck size={12} strokeWidth={2.5} />
            EXECUTIVE LEADERSHIP
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            style={{
              fontSize: "clamp(1.4rem, 3.6vw, 2.4rem)",
              fontWeight: 800,
              color: "#111827",
              letterSpacing: "-0.035em",
              lineHeight: 1.15,
              marginBottom: 12,
            }}
          >
            Architected by Engineering.{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Scaled by Strategy.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.14 }}
            style={{
              fontSize: "clamp(0.82rem, 1.4vw, 0.92rem)",
              color: "#6B7280",
              lineHeight: 1.6,
              margin: "0 auto",
            }}
          >
            Meet the founders bridging deep technical architecture and market-tested growth acquisition to deliver unmatched ROI for our enterprise partners.
          </motion.p>
        </div>

        {/* Founders Cards Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "clamp(20px, 3vw, 28px)",
            alignItems: "stretch",
          }}
        >
          {founders.map((founder, index) => (
            <motion.article
              key={founder.name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.12 }}
              whileHover={{ y: -4 }}
              style={{
                background: "#FFFFFF",
                borderRadius: "16px",
                border: "1px solid #E5E7EB",
                padding: "clamp(20px, 3vw, 28px)",
                display: "flex",
                flexDirection: "column",
                boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 2px 8px -2px rgba(0, 0, 0, 0.03)",
                transition: "border-color 0.25s ease, box-shadow 0.25s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(99, 102, 241, 0.35)";
                e.currentTarget.style.boxShadow = "0 12px 30px -8px rgba(99, 102, 241, 0.12), 0 4px 12px -2px rgba(0, 0, 0, 0.04)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#E5E7EB";
                e.currentTarget.style.boxShadow = "0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 2px 8px -2px rgba(0, 0, 0, 0.03)";
              }}
            >
              {/* Profile Header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "clamp(14px, 2vw, 18px)",
                  marginBottom: 20,
                }}
              >
                <div
                  style={{
                    position: "relative",
                    width: 76,
                    height: 76,
                    borderRadius: "14px",
                    overflow: "hidden",
                    border: "1px solid #E5E7EB",
                    background: "#F8FAFC",
                    flexShrink: 0,
                    boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
                  }}
                >
                  <Image
                    src={founder.image}
                    alt={founder.name}
                    fill
                    sizes="76px"
                    style={{ objectFit: "cover" }}
                    priority
                  />
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                    <h3
                      style={{
                        fontSize: "clamp(1.05rem, 1.8vw, 1.25rem)",
                        fontWeight: 700,
                        color: "#111827",
                        letterSpacing: "-0.02em",
                        margin: 0,
                      }}
                    >
                      {founder.name}
                    </h3>
                    <CheckCircle2
                      size={16}
                      style={{ color: "#6366F1", flexShrink: 0 }}
                      aria-label="Verified Founder"
                    />
                  </div>

                  <span
                    style={{
                      display: "inline-block",
                      background: "rgba(99, 102, 241, 0.08)",
                      border: "1px solid rgba(99, 102, 241, 0.18)",
                      borderRadius: "6px",
                      padding: "3px 8px",
                      fontSize: "12px",
                      fontWeight: 600,
                      color: "#4F46E5",
                      lineHeight: 1.35,
                      letterSpacing: "0.005em",
                    }}
                  >
                    {founder.role}
                  </span>
                </div>
              </div>

              {/* Quote Block */}
              <div
                style={{
                  position: "relative",
                  background: "#F9FAFB",
                  border: "1px solid #F3F4F6",
                  borderLeft: "3px solid #6366F1",
                  borderRadius: "10px",
                  padding: "16px 18px",
                  marginBottom: 22,
                  flexGrow: 1,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <Quote
                  size={18}
                  style={{
                    color: "#818CF8",
                    opacity: 0.7,
                    marginBottom: 6,
                    transform: "scaleX(-1)",
                  }}
                />
                <p
                  style={{
                    fontSize: "13.5px",
                    lineHeight: 1.62,
                    color: "#374151",
                    fontWeight: 450,
                    fontStyle: "italic",
                    margin: 0,
                  }}
                >
                  “{founder.quote.replace(/^[“”"]|[“”"]$/g, "")}”
                </p>
              </div>

              {/* Core Domain Expertise */}
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: "11.5px",
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: "#6B7280",
                    marginBottom: 10,
                  }}
                >
                  <Sparkles size={13} style={{ color: "#6366F1" }} />
                  <span>Core Domain Expertise</span>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, 1fr)",
                    gap: 8,
                  }}
                >
                  {founder.expertise.map((item) => (
                    <div
                      key={item.label}
                      style={{
                        background: "#FFFFFF",
                        border: "1px solid #E5E7EB",
                        borderRadius: "8px",
                        padding: "8px 10px",
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        transition: "all 0.2s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = "rgba(99, 102, 241, 0.3)";
                        e.currentTarget.style.background = "rgba(99, 102, 241, 0.03)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = "#E5E7EB";
                        e.currentTarget.style.background = "#FFFFFF";
                      }}
                    >
                      <span
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: "6px",
                          background: "rgba(99, 102, 241, 0.08)",
                          color: "#4F46E5",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        {item.icon}
                      </span>
                      <span
                        style={{
                          fontSize: "12px",
                          fontWeight: 600,
                          color: "#1F2937",
                          lineHeight: 1.3,
                        }}
                      >
                        {item.label}
                      </span>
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
