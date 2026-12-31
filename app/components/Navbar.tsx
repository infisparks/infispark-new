"use client";
import { useState, useEffect } from "react";
import { MessageCircle, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Brand() {
  return (
    <Link href="/" className="spark-brand" aria-label="Infispark home">
      <Image
        src="/newlogo-clean.png"
        width={2031}
        height={488}
        alt="Infispark"
        unoptimized
      />
    </Link>
  );
}
const links = [
  ["Home", "/"],
  ["Clients", "/#clients"],
  ["Services", "/services"],
  ["Our Work", "/#work"],
  ["Healthcare", "/#healthcare"],
  ["Technology", "/#technology"],
  ["Awards", "/#awards"],
  ["About Us", "/#founders"],
  ["Blog", "/blog"],
];
export default function Navbar() {
  const [open, toggle] = useState(false);
  const path = usePathname();
  const [active, mark] = useState(path);
  useEffect(() => {
    const track = () => {
      if (path !== "/") {
        mark("/" + path.split("/")[1]);
        return;
      }
      const current = [
        "clients",
        "solutions",
        "work",
        "healthcare",
        "technology",
        "awards",
        "founders",
        "contact",
      ]
        .filter(
          (id) =>
            (document.getElementById(id)?.getBoundingClientRect().top ??
              Infinity) <= 120,
        )
        .pop();
      mark(
        current === "solutions" ? "/services" : current ? "/#" + current : "/",
      );
    };
    track();
    window.addEventListener("scroll", track, { passive: true });
    return () => window.removeEventListener("scroll", track);
  }, [path]);
  return (
    <header
      className="spark-head"
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle(false);
      }}
    >
      <div className="stage">
        <div onClick={() => toggle(false)}>
          <Brand />
        </div>
        <nav className={open ? "opened" : ""} id="main-links">
          {links.map(([label, url]) => (
            <Link
              key={url}
              href={url}
              onClick={() => toggle(false)}
              aria-current={active === url ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <a href="#contact" className="spark-btn" onClick={() => toggle(false)}>
          <MessageCircle size={18} />
          Let’s Talk
        </a>
        <button
          aria-controls="main-links"
          aria-expanded={open}
          className="spark-menu"
          aria-label="Toggle navigation"
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
