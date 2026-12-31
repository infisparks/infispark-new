"use client";
import { useState, useRef, useId } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronDown,
  Search,
  LockKeyhole,
  X,
} from "lucide-react";
import { clients, archive, type Client } from "../constants/work";

function logoStyle(logo?: string) {
  if (logo === "first-option" || logo === "armee" || logo === "mumbra-pizza")
    return "featured-logo";
  return logo &&
    ![
      "chatpie",
      "connectangels",
      "drlaxman",
      "evenergy",
      "organiza",
      "taxiservicebihar",
    ].includes(logo)
    ? "keyed"
    : "";
}
function ClientLogo({ client, alt = "" }: { client: Client; alt?: string }) {
  const style = logoStyle(client.logo);
  return (
    <Image
      unoptimized={style !== "featured-logo"}
      className={style}
      src={
        client.logo === "first-option"
          ? "/clients/first-option.webp"
          : "/clients/" + client.logo + ".png"
      }
      width={320}
      height={100}
      alt={alt}
    />
  );
}
function usePrivateNotice() {
  const titleId = useId(),
    descriptionId = useId();
  const notice = useRef<HTMLDialogElement>(null);
  const [selected, select] = useState<Client>();
  function showNotice(client: Client) {
    select(client);
    notice.current?.showModal();
  }
  return {
    showNotice,
    privacyDialog: (
      <dialog
        className="private-client"
        ref={notice}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        onClick={(e) => {
          if (e.target === e.currentTarget) notice.current?.close();
        }}
      >
        <div>
          <button
            className="exit-panel"
            onClick={() => notice.current?.close()}
            aria-label="Close notice"
          >
            <X size={20} />
          </button>
          <span className="private-icon">
            <LockKeyhole size={28} />
          </span>
          <small>{selected?.name}</small>
          <h3 id={titleId}>Private management software</h3>
          <p id={descriptionId}>
            Only the client’s authorized staff can access this system. To
            protect confidential data, we don’t provide a public link or live
            preview.
          </p>
          <button className="spark-btn" onClick={() => notice.current?.close()}>
            Close
          </button>
        </div>
      </dialog>
    ),
  };
}
export function Clients() {
  const { showNotice, privacyDialog } = usePrivateNotice();
  const [expanded, setExpanded] = useState(false);
  const [search, filter] = useState("");
  const results = clients.filter((c) =>
    [c.name, c.sector, c.description]
      .join(" ")
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );
  return (
    <section id="clients" className="partners">
      <div className="stage">
        {/* The portfolio uses #47704c as a matte on legacy logos. */}
        <svg
          width="0"
          height="0"
          aria-hidden="true"
          style={{ position: "absolute" }}
        >
          <filter id="matte" colorInterpolationFilters="sRGB">
            <feFlood floodColor="#47704c" result="matte" />
            <feBlend in="SourceGraphic" in2="matte" mode="difference" />
            <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 4 3 4 0 -0.48" />
            <feComposite in="SourceGraphic" operator="in" />
          </filter>
        </svg>
        <h2>Companies our team has worked with</h2>
        <div className="logo-line">
          {clients.slice(0, 6).map((c) =>
            c.url ? (
              <a
                href={c.url}
                key={c.name}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ClientLogo client={c} alt={c.name} />
              </a>
            ) : (
              <button
                key={c.name}
                onClick={() => showNotice(c)}
                aria-haspopup="dialog"
              >
                <ClientLogo client={c} alt={c.name} />
              </button>
            ),
          )}
        </div>
        <button
          className="text-action"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded
            ? "Hide clients"
            : "View all " + clients.length + " clients"}
          <ChevronDown size={16} />
        </button>
        {privacyDialog}
        {expanded && (
          <div className="directory">
            <label>
              <Search size={18} />
              <input
                type="search"
                placeholder="Search clients or industries"
                aria-label="Search clients or industries"
                value={search}
                onChange={(e) => filter(e.target.value)}
              />
            </label>
            <div className="client-grid">
              {results.map((c) => (
                <article key={c.name}>
                  {c.logo && <ClientLogo client={c} />}
                  <small>{c.sector}</small>
                  <h3>
                    {c.url ? (
                      <a href={c.url} target="_blank" rel="noopener noreferrer">
                        {c.name} <ArrowUpRight size={16} />
                      </a>
                    ) : (
                      <button
                        onClick={() => showNotice(c)}
                        aria-haspopup="dialog"
                      >
                        {c.name} <LockKeyhole size={15} />
                      </button>
                    )}
                  </h3>
                  <p>{c.description}</p>
                </article>
              ))}
            </div>
            {!results.length && (
              <p role="status">
                No matching clients. Try another name or industry.
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
export function Work() {
  const { showNotice, privacyDialog } = usePrivateNotice();
  const featured = clients.filter((c) =>
    ["first-option", "armee", "mumbra-pizza", "investarise"].includes(c.logo ?? ""),
  );
  return (
    <section className="block-space stage" id="work">
      <div className="kicker">Our work</div>
      <div className="title-row">
        <h2>Selected client projects</h2>
        <a href="#healthcare" className="text-action">
          Explore healthcare <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="product-grid">
        {featured.map((c) => {
          const body = (
            <>
              <div>
                <ClientLogo client={c} />
              </div>
              <small>{c.sector}</small>
              <h3>
                {c.name}
                {c.url ? <ArrowUpRight size={21} /> : <LockKeyhole size={18} />}
              </h3>
              <p>{c.description}</p>
            </>
          );
          return c.url ? (
            <a
              key={c.name}
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {body}
            </a>
          ) : (
            <button
              key={c.name}
              aria-haspopup="dialog"
              onClick={() => showNotice(c)}
            >
              {body}
            </button>
          );
        })}
      </div>
      {privacyDialog}
      <details className="archive">
        <summary>
          More projects from our founder <ChevronDown />
        </summary>
        <p>
          Shaikh Mudassir’s academic, freelance and independent work. The
          Android studies are unaffiliated with the original platforms.
        </p>
        {[
          ...archive,
          ...clients
            .filter(
              (c) =>
                c.sector === "Community" || c.name === "Al-Kashif Enterprises",
            )
            .map((c) => [c.name, "Freelance", c.description, c.url]),
        ].map(([title, type, desc, url]) => (
          <div key={title}>
            <small>{type}</small>
            <h3>
              {url ? (
                <a href={url} target="_blank" rel="noopener noreferrer">
                  {title} <ArrowUpRight size={16} />
                </a>
              ) : (
                title
              )}
            </h3>
            <p>{desc}</p>
          </div>
        ))}
      </details>
    </section>
  );
}
