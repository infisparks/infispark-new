import Image from "next/image";
import { ArrowRight, ArrowDown } from "lucide-react";
export default function HeroSection() {
  return (
    <section id="hero" className="spark-hero">
      <div className="stage">
        <div className="intro">
          <div className="kicker">Software development company</div>
          <h1>
            Custom software
            <br />
            <span>built to scale.</span>
          </h1>
          <p>
            We design and build web platforms, mobile apps and AI tools that
            help businesses run better and grow.
          </p>
          <div className="actions">
            <a className="spark-btn" href="#contact">
              Start a Project <ArrowRight size={19} />
            </a>
            <a className="spark-btn ghost" href="#work">
              Explore Our Work <ArrowDown size={18} />
            </a>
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
