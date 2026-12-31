"use client";

import Navbar from "@/app/components/Navbar";
import ContactFooter from "@/app/components/ContactFooter";
import GoToTop from "@/app/components/GoToTop";

import { CheckCircle2, ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Service } from "@/app/constants/servicesData";

export default function ServiceDetailClient({ service }: { service: Service }) {
  return (
    <>
      <Navbar />
      <main className="detail">
        <section className="stage block-space">
          <Link className="text-action" href="/services">
            <ArrowLeft size={18} />
            All services
          </Link>
          <h1>{service.title}</h1>
          <p>{service.description}</p>
          <a className="spark-btn" href="#contact">
            Start a project <ArrowUpRight size={18} />
          </a>
          <div className="service-body">
            <aside>
              <h2>Included features</h2>
              {service.features.map((f) => (
                <div key={f}>
                  <CheckCircle2 size={20} />
                  {f}
                </div>
              ))}
            </aside>
            <div>
              <h2>How it works</h2>
              {service.detailedContent.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </div>
        </section>
      </main>
      <ContactFooter />
      <GoToTop />
    </>
  );
}
