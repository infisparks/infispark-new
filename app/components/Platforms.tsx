"use client";
import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const platforms = [
  [
    "ios",
    "iOS",
    "Apps for iPhone and iPad",
    "Give customers a way to book appointments, place orders and track updates on the go.",
    "mobile-app-development",
  ],
  [
    "android",
    "Android",
    "Android apps for teams in the field",
    "Capture orders, scan inventory and sync records when a connection returns.",
    "mobile-app-development",
  ],
  [
    "windows",
    "Windows",
    "Desktop tools for busy counters",
    "Connect billing, barcode scanners and receipt printers in one workspace.",
  ],
  [
    "macos",
    "macOS",
    "Mac apps for everyday operations",
    "Bring files, approvals and reporting together in a desktop app for your team.",
  ],
  [
    "linux",
    "Linux",
    "Services that run on Linux",
    "Run background jobs, scheduled imports and APIs on your cloud or local servers.",
  ],
  [
    "web",
    "Web",
    "Web platforms for customers and staff",
    "Let customers book and pay online while your team manages orders in a shared dashboard.",
    "ecommerce-software",
  ],
  [
    "ai",
    "AI",
    "AI assistants for your business",
    "Turn support conversations into summaries and suggest replies for your team to review.",
    "ai-custom-software",
  ],
  [
    "automation",
    "Automation",
    "Workflows that connect your tools",
    "Route new enquiries to your CRM, assign a follow-up and send a WhatsApp confirmation.",
    "whatsapp-api-integration",
  ],
];
export default function Platforms() {
  const [active, setActive] = useState(5);
  const [file, , heading, copy, slug] = platforms[active];
  return (
    <div className="platforms">
      <div
        className="platform-options"
        role="group"
        aria-label="Explore what we build"
      >
        {platforms.map(([id, name], i) => (
          <button
            key={id}
            aria-pressed={active === i}
            onClick={() => setActive(i)}
          >
            <Image
              width={72}
              height={72}
              src={"/platforms/" + id + ".png"}
              unoptimized
              alt=""
            />
            {name}
          </button>
        ))}
      </div>
      <div className="platform-detail" aria-live="polite">
        <div key={file}>
          <h3>{heading}</h3>
          <p>{copy}</p>
        </div>
        {slug ? (
          <Link className="text-action" href={"/services/" + slug}>
            Explore service <ArrowUpRight size={16} />
          </Link>
        ) : (
          <a className="text-action" href="#contact">
            Discuss a project <ArrowUpRight size={16} />
          </a>
        )}
      </div>
    </div>
  );
}
