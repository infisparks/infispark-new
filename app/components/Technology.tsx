"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Check, TrendingUp, ShieldCheck, ChevronDown } from "lucide-react";

const stack = [
  ["nextjs", "Next.js", "Web platforms"],
  ["react", "React", "Interactive interfaces"],
  ["flutter", "Flutter", "iOS & Android"],
  ["docker", "Docker", "App deployment"],
  ["postgresql", "PostgreSQL", "Relational data"],
  ["supabase", "Supabase", "Backend & access"],
  ["firebase", "Firebase", "Real-time updates"],
  ["mongodb", "MongoDB", "Document storage"],
];

const scenarios = [
  {
    title: "Backups & recovery",
    symbol: ShieldCheck,
    heading: "Recover your data",
    steps: [
      {
        icon: "database",
        label: "Take a snapshot",
        copy: "Capture a consistent copy of the database on a schedule that fits your business.",
      },
      {
        icon: "backup",
        label: "Store securely",
        copy: "Keep encrypted copies in separate storage so a failure on the main server doesn’t take your backups with it.",
      },
      {
        icon: "restore",
        label: "Test recovery",
        copy: "Restore a copy in an isolated environment and check records and application access before switching over.",
      },
    ],
  },
  {
    title: "Scaling",
    symbol: TrendingUp,
    heading: "Handle a traffic spike",
    steps: [
      {
        icon: "visitors",
        label: "Detect demand",
        copy: "A launch brings in more visitors. Monitor request volume and response time to spot rising demand.",
      },
      {
        icon: "servers",
        label: "Add capacity",
        copy: "Start additional copies of the application and check that each one is ready for traffic.",
      },
      {
        icon: "balance",
        label: "Balance traffic",
        copy: "Route new requests across healthy instances and reduce capacity when traffic returns to normal.",
      },
    ],
  },
];
function ArchitectureDemo() {
  const [mode, choose] = useState(0);
  const [step, show] = useState(0);
  const [playing, play] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(preference.matches);
    update();
    preference.addEventListener("change", update);
    let first = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const inView = entry.intersectionRatio >= 0.2;
        setVisible(inView);
        if (inView && first) {
          first = false;
          if (!preference.matches) play(true);
        }
      },
      { threshold: [0, 0.2] },
    );
    if (panel.current) observer.observe(panel.current);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", update);
    };
  }, []);

  const scenario = scenarios[mode];
  useEffect(() => {
    if (!playing || !visible || reduced) return;
    const timer = setTimeout(() => play(false), 4200);
    return () => clearTimeout(timer);
  }, [playing, visible, reduced, step, mode]);
  return (
    <section
      ref={panel}
      className="architecture"
      id="infrastructure"
      aria-label="Infrastructure overview"
    >
      <div className="demo-heading">
        <div>
          <div className="demo-tag">Infrastructure</div>
          <h3>Secure, Scalable Solutions</h3>
        </div>
        <div
          className="scenario-switch"
          role="group"
          aria-label="Choose a topic"
        >
          {scenarios.map(({ title, symbol: Symbol }, i) => (
            <button
              key={title}
              aria-pressed={mode === i}
              onClick={() => {
                choose(i);
                show(0);
                play(!reduced);
              }}
            >
              <Symbol size={17} />
              {title}
            </button>
          ))}
        </div>
      </div>
      <div className="demo-layout">
        <div className="demo-visual">
          <Image
            width={640}
            height={320}
            unoptimized
            src={
              "/infrastructure/" +
              scenario.steps[step].icon +
              (playing && visible && !reduced ? ".gif" : "-still.webp")
            }
            alt={
              mode === 0
                ? "Data travels from the source database to a separate backup and recovery system."
                : "A load balancer distributes incoming traffic across application servers."
            }
          />
        </div>
        <div className="demo-info">
          <h4>{scenario.heading}</h4>
          <div className="process" role="group" aria-label="Choose a step">
            {scenario.steps.map(({ icon, label }, i) => (
              <button
                key={icon}
                className={i < step ? "complete" : ""}
                aria-current={step === i ? "step" : undefined}
                onClick={() => {
                  show(i);
                  play(!reduced);
                }}
              >
                <span className="step-number">
                  {i < step ? (
                    <Check size={15} aria-label="Completed" />
                  ) : (
                    "0" + (i + 1)
                  )}
                </span>
                <Image
                  src={"/infrastructure/" + icon + ".webp"}
                  width={140}
                  height={140}
                  alt=""
                  unoptimized
                />
                {label}
              </button>
            ))}
          </div>
          <div className="demo-caption">
            <div aria-live="polite" aria-atomic="true">
              <div className="demo-tag">
                Step {step + 1} of {scenario.steps.length}
              </div>
              <p key={scenario.steps[step].icon}>{scenario.steps[step].copy}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default function Technology() {
  return (
    <section id="technology" className="technology block-space">
      <div className="stage">
        <div className="kicker">Technology</div>
        <h2>Inside our stack</h2>
        <p>From the screens your customers see to the databases behind them.</p>
        <div className="tech-grid">
          {stack.map(([file, name, description]) => (
            <div key={file}>
              <Image
                src={"/technology/" + file + ".png"}
                alt=""
                width={84}
                height={84}
                unoptimized
              />
              <div>
                <h3>{name}</h3>
                <p>{description}</p>
              </div>
            </div>
          ))}
        </div>
        <details>
          <summary>
            More tools we use <ChevronDown size={17} />
          </summary>
          <div className="tools-grid">
            {[
              ["typescript", "TypeScript"],
              ["javascript", "JavaScript"],
              ["dart", "Dart"],
              ["tailwind", "Tailwind CSS"],
              ["node", "Node.js"],
              ["sql", "SQL"],
              ["cloudflare", "Cloudflare D1"],
              ["server", "Cloud VPS"],
              ["vercel", "Vercel"],
              ["chatgpt", "ChatGPT"],
              ["claude", "Claude"],
              ["gemini", "Gemini"],
              ["grok", "Grok"],
              ["cursor", "Cursor"],
              ["antigravity", "Google Antigravity"],
              ["whatsapp", "WhatsApp Business API"],
            ].map(([file, name], i) => (
              <div key={file} style={{ animationDelay: (i % 4) * 55 + "ms" }}>
                <Image
                  src={"/technology/" + file + ".png"}
                  width={56}
                  height={56}
                  alt=""
                  unoptimized
                />
                {name}
              </div>
            ))}
          </div>
        </details>
        <ArchitectureDemo />
      </div>
    </section>
  );
}
