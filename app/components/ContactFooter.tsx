"use client";
import Link from "next/link";
import {
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  UserRound,
  Building2,
  MessageCircle,
  Globe,
  Smartphone,
  Layers,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { Brand } from "./Navbar";
const whatsapp = "https://wa.me/919958399157";
const options = [
  ["Web", Globe],
  ["Mobile", Smartphone],
  ["Software", Layers],
  ["AI", Sparkles],
] as const;
const faqsData = [
  [
    "Can you build a custom product from scratch?",
    "Yes. We start by mapping your workflow, then design, build and test the software with your team.",
  ],
  [
    "Can you add AI or WhatsApp to our existing system?",
    "We can connect your CRM or database to AI workflows, voice dictation and WhatsApp notifications.",
  ],
  [
    "How long does a project take?",
    "Most builds take 4 to 12 weeks depending on the features and integrations. We share progress every week.",
  ],
  [
    "Do you offer support after launch?",
    "Yes. We offer ongoing monitoring, backups, security updates and developer support.",
  ],
];
export default function ContactFooter() {
  const [projectType, setProjectType] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "", // used for Company Name
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    if (errors[id]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Full Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Work Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.subject.trim())
      newErrors.subject = "Company Name is required";

    setErrors(newErrors);
    if (Object.keys(newErrors).length)
      document.getElementById(Object.keys(newErrors)[0])?.focus();
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const message = [
      "Hi Infispark, I’d like to discuss a project.",
      "Name: " + formData.name.trim(),
      "Email: " + formData.email.trim(),
      "Company: " + formData.subject.trim(),
      projectType && "Project type: " + projectType,
      formData.message.trim() && "Details: " + formData.message.trim(),
    ]
      .filter(Boolean)
      .join("\n");
    const chat = new URL(whatsapp);
    chat.searchParams.set("text", message);
    window.location.assign(chat.href);
  };

  return (
    <footer className="reach">
      <section className="stage faq block-space">
        <h2>Common questions</h2>
        <div>
          {faqsData.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <ChevronDown size={18} />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section id="contact" className="enquiry block-space">
        <div className="stage contact-main">
          <div className="contact-intro">
            <div className="kicker">Contact Infispark</div>
            <h2>
              Let’s build <br />
              your next <em>project.</em>
            </h2>
            <p>
              Tell us what you need. Our team will follow up with questions, a
              technical approach and next steps.
            </p>
            <div className="channels">
              <a href="mailto:infisparks@gmail.com">
                <Mail />
                <span>
                  Email us<strong>infisparks@gmail.com</strong>
                </span>
              </a>
              <a href={whatsapp}>
                <MessageCircle />
                <span>
                  WhatsApp<strong>+91 99583 99157</strong>
                </span>
              </a>
              <a href="tel:+918108821353">
                <Phone />
                <span>
                  Call us<strong>+91 81088 21353</strong>
                </span>
              </a>
              <div>
                <MapPin />
                <span>
                  Mumbai office
                  <strong>BKC G-Block, Bandra, Mumbai 400051</strong>
                </span>
              </div>
            </div>
          </div>
          <form onSubmit={handleSubmit} noValidate>
            <h3>Tell us about your project</h3>
            <fieldset>
              <legend>What are you interested in?</legend>
              <div className="interest">
                {options.map(([label, Icon]) => (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={label === projectType}
                    onClick={() =>
                      setProjectType(projectType === label ? "" : label)
                    }
                  >
                    <Icon size={16} />
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>
            {(
              [
                ["name", "Full name", "Your name", UserRound],
                ["email", "Work email", "you@company.com", Mail],
                ["subject", "Company", "Company name", Building2],
              ] as const
            ).map(([id, title, placeholder, Icon]) => (
              <label key={id}>
                {title}
                <span className="input-box">
                  <Icon size={17} />
                  <input
                    id={id}
                    placeholder={placeholder}
                    required
                    type={id === "email" ? "email" : "text"}
                    autoComplete={id === "subject" ? "organization" : id}
                    value={formData[id]}
                    onChange={handleInputChange}
                    aria-invalid={!!errors[id]}
                    aria-describedby={errors[id] ? id + "-error" : undefined}
                  />
                </span>
                {errors[id] && (
                  <span id={id + "-error"} role="alert">
                    {errors[id]}
                  </span>
                )}
              </label>
            ))}
            <label>
              Project details <span className="optional">(optional)</span>
              <textarea
                id="message"
                rows={3}
                placeholder="What would you like to build or improve?"
                value={formData.message}
                onChange={handleInputChange}
              />
            </label>
            <button type="submit" className="spark-btn whatsapp-form">
              <MessageCircle size={19} />
              Continue to WhatsApp
            </button>
            <p className="whatsapp-note">
              Review your enquiry in WhatsApp, then tap Send.
            </p>
          </form>
        </div>
      </section>
      <div className="night">
        <div className="stage">
          <div className="base">
            <Brand />
            <Link href="/services">Services</Link>
            <Link href="/#work">Our work</Link>
            <Link href="/#awards">Awards</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/internship">Internships</Link>
            <span>© {new Date().getFullYear()} Infispark Technologies LLP</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
