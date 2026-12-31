import Platforms from "./Platforms";
import Link from "next/link";
import { services } from "../constants/servicesData";
import { ArrowUpRight } from "lucide-react";
export default function SolutionsShowcase({
  full = false,
}: {
  full?: boolean;
}) {
  const Heading = full ? "h1" : "h2";
  return (
    <section id="solutions" className="solutions block-space">
      <div className="stage">
        <div className="kicker">Services</div>
        <div className="title-row">
          <Heading>What we build</Heading>
          {!full && (
            <Link href="/services" className="text-action">
              All services <ArrowUpRight size={18} />
            </Link>
          )}
        </div>
        <Platforms />
        <div className="service-list">
          {services.map((s) => (
            <Link href={"/services/" + s.slug} key={s.slug}>
              {s.icon}
              <div>
                <h3>{s.title}</h3>
                {full && <p>{s.features.join(" · ")}</p>}
              </div>
              <ArrowUpRight size={21} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
