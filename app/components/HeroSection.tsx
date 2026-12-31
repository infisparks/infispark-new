import Image from "next/image";
import { ArrowRight, ArrowDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="hero" className="spark-hero">
      <div className="stage">
        <div className="intro">
          <div className="kicker">Software development company · Mumbai</div>
          <h1>
            Smart Systems for
            <br />
            <span>Modern Operations.</span>
          </h1>
          <p>
            We design and build web platforms, mobile apps and AI tools that
            help businesses run better and grow.
          </p>
          <div className="actions">
            <a className="spark-btn" href="#contact">
              Start a Project <ArrowRight size={18} />
            </a>
            <a className="spark-btn ghost" href="#solutions">
              Explore Solutions <ArrowDown size={17} />
            </a>
          </div>
          <div className="hero-metrics" aria-label="Key highlights">
            <div>
              <strong>25+</strong>
              <span>Clients</span>
            </div>
            <div>
              <strong>99.99%</strong>
              <span>Uptime SLA</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>Custom Code</span>
            </div>
          </div>
        </div>
        <Image
          src="/stack.svg"
          width={800}
          height={650}
          className="spark-art"
          alt=""
          preload
          unoptimized
        />
      </div>
    </section>
  );
}
