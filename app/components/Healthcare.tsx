"use client";
import Image from "next/image";
import { useState } from "react";
import {
  ArrowUpRight,
  ChevronRight,
  Building2,
  Stethoscope,
  FlaskConical,
  FileHeart,
  Mic,
  Receipt,
} from "lucide-react";
import { projects } from "../constants/work";

const modules = [
  {
    key: "hospital",
    name: "Hospitals",
    summary: "Admissions, wards and discharge",
    Icon: Building2,
  },
  {
    key: "clinic",
    name: "Clinics",
    summary: "Appointments and prescriptions",
    Icon: Stethoscope,
  },
  {
    key: "lab",
    name: "Pathology labs",
    summary: "Test results and reporting",
    Icon: FlaskConical,
  },
];

const features = [
  {
    key: "records",
    label: "Digital patient records",
    copy: "Keep visit history, clinical notes and allergy information together.",
    Icon: FileHeart,
  },
  {
    key: "voice",
    label: "AI voice scribe",
    copy: "Turn dictated observations into draft notes for clinician review.",
    Icon: Mic,
  },
  {
    key: "billing",
    label: "Integrated billing",
    copy: "Connect consultations, lab tests and hospital charges to one bill.",
    Icon: Receipt,
  },
];

export default function Healthcare() {
  const [active, setActive] = useState(0);
  const [title, , description, url] = projects[active];

  return (
    <section id="healthcare" className="health block-space">
      <div className="stage">
        <div className="health-top">
          <div>
            <div className="kicker">Our healthcare specialty</div>
            <h2>Healthcare software by InfiPlus</h2>
            <p>
              We build software for hospitals, clinics and diagnostic labs.
              InfiPlus connects patient care, medical records and billing in one
              system.
            </p>
          </div>
          <a
            className="spark-btn"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit InfiPlus <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="health-showcase">
          <div
            className="health-options"
            role="group"
            aria-label="Explore InfiPlus software"
          >
            <Image
              src="/infiplus-logo.png"
              alt="InfiPlus — AI Automation for Hospitals"
              width={160}
              height={54}
              unoptimized
              style={{ width: 156, height: "auto", objectFit: "contain" }}
            />
            {modules.map(({ key, name, summary, Icon }, i) => (
              <button
                key={key}
                aria-pressed={i === active}
                onClick={() => setActive(i)}
              >
                <span className="health-icon-badge" aria-hidden="true">
                  <Icon size={22} strokeWidth={2.1} />
                </span>
                <span>
                  <strong>{name}</strong>
                  {summary}
                </span>
                <ChevronRight size={18} className="health-chevron" />
              </button>
            ))}
          </div>

          <figure key={title} aria-live="polite">
            <div>
              <Image
                src={"/work/product" + active + ".webp"}
                width={1280}
                height={active === 2 ? 512 : 853}
                unoptimized
                alt={title + " interface"}
              />
            </div>
            <figcaption>
              <strong>{title}</strong>
              {description}
            </figcaption>
          </figure>
        </div>

        <div className="health-features">
          {features.map(({ key, label, copy, Icon }) => (
            <div key={key}>
              <span className="health-icon-badge health-icon-badge--lg" aria-hidden="true">
                <Icon size={22} strokeWidth={2.1} />
              </span>
              <div>
                <h3>{label}</h3>
                <p>{copy}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
