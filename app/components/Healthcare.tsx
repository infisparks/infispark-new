"use client";
import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { projects } from "../constants/work";

const modules = [
  ["hospital", "Hospitals", "Admissions, wards and discharge"],
  ["clinic", "Clinics", "Appointments and prescriptions"],
  ["lab", "Pathology labs", "Test results and reporting"],
];
const features = [
  [
    "records",
    "Digital patient records",
    "Keep visit history, clinical notes and allergy information together.",
  ],
  [
    "voice",
    "AI voice scribe",
    "Turn dictated observations into draft notes for clinician review.",
  ],
  [
    "billing",
    "Integrated billing",
    "Connect consultations, lab tests and hospital charges to one bill.",
  ],
];
function Icon({ file }: { file: string }) {
  return (
    <Image
      src={"/healthcare/" + file + ".webp"}
      width={64}
      height={64}
      unoptimized
      alt=""
    />
  );
}
export default function Healthcare() {
  const [active, setActive] = useState(0);
  const [title, , description, url] = projects[active];
  return (
    <section id="healthcare" className="health block-space">
      <div className="stage">
        <div className="health-top">
          <div>
            <div className="kicker">Our healthcare specialty</div>
            <h2>Healthcare software by Infiplus</h2>
            <p>
              We build software for hospitals, clinics and diagnostic labs.
              Infiplus connects patient care, medical records and billing in one
              system.
            </p>
          </div>
          <a
            className="spark-btn"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit Infiplus <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="health-showcase">
          <div
            className="health-options"
            role="group"
            aria-label="Explore Infiplus software"
          >
            <Image
              src="/healthcare/infiplus.png"
              alt="Infiplus"
              width={172}
              height={43}
            />
            {modules.map(([file, name, summary], i) => (
              <button
                key={file}
                aria-pressed={i === active}
                onClick={() => setActive(i)}
              >
                <Icon file={file} />
                <span>
                  <strong>{name}</strong>
                  {summary}
                </span>
                <ChevronRight size={18} />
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
          {features.map(([file, label, copy]) => (
            <div key={file}>
              <Icon file={file} />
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
