"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Expand, MapPin, Trophy, X } from "lucide-react";

const honors = [
  {
    id: "investarise",
    place: "Taj Exotica Resort, Dubai, UAE",
    title: "Digital Excellence Award",
    year: 2026,
    copy: "The Investarise Global Investor Summit presented this award to Infispark founder Shaikh Mudassir for his support of the event.",
    photos: [
      "Award presentation on stage in Dubai",
      "Three attendees with the award at the summit",
      "Summit attendees beside the event backdrop",
      "Digital Excellence Award presented to Shaikh Mudassir",
    ],
  },
  {
    id: "isrc",
    place: "Taj Mahal Palace, Mumbai, India",
    title: "Bharat Ka Best Brand Award",
    year: 2024,
    copy: "The International STEM & Robotics Championship (ISRC) received this award for technical skill education. Shaikh Mudassir served as ISRC’s CTO.",
    photos: [
      "ISRC team holding the award in Mumbai",
      "Bharat Ka Best Brand Award plaque for ISRC",
      "Shaikh Mudassir holding the award and certificate",
    ],
  },
];
export default function Awards() {
  const [event, select] = useState(0);
  const [index, setIndex] = useState(0);
  const gallery = useRef<HTMLDialogElement>(null);
  const award = honors[event];
  const src = (i: number) =>
    "/awards/achivement_" + award.id + "_" + (i + 1) + ".jpeg";
  function move(by: number) {
    setIndex((i) => (i + by + award.photos.length) % award.photos.length);
  }
  const controls = (
    <div className="award-controls">
      <button aria-label="Previous photo" onClick={() => move(-1)}>
        <ArrowLeft size={20} />
      </button>
      <span aria-live="polite">
        {index + 1} / {award.photos.length}
      </span>
      <button aria-label="Next photo" onClick={() => move(1)}>
        <ArrowRight size={20} />
      </button>
    </div>
  );
  return (
    <section id="awards" className="honors block-space">
      <div className="stage">
        <div className="kicker">Recognition</div>
        <div className="title-row">
          <h2>Awards &amp; milestones</h2>
          <div className="places" role="group" aria-label="Award location">
            {["Dubai, UAE", "Mumbai, India"].map((city, i) => (
              <button
                key={city}
                aria-pressed={event === i}
                onClick={() => {
                  select(i);
                  setIndex(0);
                }}
              >
                {city}
              </button>
            ))}
          </div>
        </div>
        <div className="award-panel">
          <button
            className="award-photo"
            aria-label="Enlarge award photo"
            onClick={() => gallery.current?.showModal()}
          >
            <Image
              key={src(index)}
              alt={award.photos[index]}
              src={src(index)}
              fill
              unoptimized
            />
            <Expand size={20} />
          </button>
          <div className="award-copy" key={award.id}>
            <div className="award-year">
              <Trophy size={22} /> {award.year}
            </div>
            <h3>{award.title}</h3>
            <div className="venue">
              <MapPin size={16} />
              {award.place}
            </div>
            <p>{award.copy}</p>
            <div className="award-gallery">
              <div className="thumbnails">
                {award.photos.map((alt, i) => (
                  <button
                    key={alt}
                    aria-label={"Show " + alt}
                    aria-pressed={index === i}
                    onClick={() => setIndex(i)}
                  >
                    <Image
                      width={60}
                      height={60}
                      src={src(i)}
                      alt=""
                      unoptimized
                    />
                  </button>
                ))}
              </div>
              {controls}
            </div>
          </div>
        </div>
        <dialog
          className="award-viewer"
          ref={gallery}
          aria-label={award.title}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") move(-1);
            if (e.key === "ArrowRight") move(1);
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) gallery.current?.close();
          }}
        >
          <button
            className="exit-panel"
            aria-label="Close photo"
            onClick={() => gallery.current?.close()}
          >
            <X />
          </button>
          <Image
            key={src(index)}
            alt={award.photos[index]}
            width={800}
            height={800}
            src={src(index)}
            unoptimized
          />
          {controls}
        </dialog>
      </div>
    </section>
  );
}
