"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  User,
  Mail,
  Building,
  Phone,
  ArrowRight,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { db } from "../lib/firebase";
import { ref, set } from "firebase/database";

interface BookDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookDemoModal({ isOpen, onClose }: BookDemoModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (isOpen) dialog.current?.showModal();
    else dialog.current?.close();
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    const key = id.replace("modal-", "");
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!formData.name.trim()) next.name = "Full Name is required";
    if (!formData.company.trim()) next.company = "Company Name is required";
    if (!formData.email.trim()) {
      next.email = "Work Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      next.email = "Enter a valid email";
    }
    if (!formData.phone.trim()) next.phone = "Contact Number is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    const quoteId = `QTE-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const payload = {
      id: quoteId,
      name: formData.name,
      company: formData.company,
      email: formData.email,
      phone: formData.phone,
      source: "BookDemoModal",
      submittedAt: new Date().toLocaleDateString("en-IN", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    set(ref(db, `contacts/${quoteId}`), payload)
      .then(() => {
        setIsSubmitting(false);
        setIsSubmitted(true);
        setFormData({ name: "", company: "", email: "", phone: "" });
      })
      .catch((err) => {
        console.error("Error submitting quote modal:", err);
        setIsSubmitting(false);
        setErrors({ submit: "Unable to submit right now. Please try again." });
      });
  };

  const handleResetAndClose = () => {
    setIsSubmitted(false);
    setErrors({});
    onClose();
  };

  const stats = [
    { label: "Timeline", value: "4–12 Weeks" },
    { label: "Ownership", value: "100% Custom Code" },
    { label: "Developer Support", value: "24/7 Active SLA" },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <dialog
          ref={dialog}
          aria-label="Request a free quote"
          onCancel={handleResetAndClose}
          style={{
            maxWidth: "none",
            maxHeight: "none",
            width: "100%",
            height: "100%",
            padding: 0,
            border: 0,
          }}
          onClick={handleResetAndClose}
          className="fixed inset-0 z-[2000] flex items-center justify-center bg-slate-900/60 p-0 sm:p-5 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e: React.MouseEvent) => e.stopPropagation()}
            className="relative grid h-[100dvh] w-full max-w-4xl grid-cols-1 overflow-y-auto bg-white sm:h-auto sm:max-h-[90dvh] sm:rounded-3xl sm:border sm:border-[#E5E7EB] sm:shadow-2xl lg:grid-cols-12"
          >
            {/* Left Side: Info (desktop/tablet) */}
            <div className="hidden lg:flex lg:col-span-5 flex-col justify-between bg-[#F5F6F8] p-8 border-r border-[#E5E7EB]">
              <div>
                <span className="section-badge mb-5">FREE CONSULTATION</span>
                <h2 className="mb-3 text-3xl font-extrabold leading-tight tracking-tight text-[#111827]">
                  Plan your{" "}
                  <span className="gradient-text-teal">software project</span>
                </h2>
                <p className="mb-8 text-sm font-medium leading-relaxed text-[#6B7280]">
                  We’ll discuss your goals, recommend a technical approach and
                  estimate the cost of your build.
                </p>

                <div className="space-y-4">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="flex items-center gap-3.5 rounded-xl border border-[#E5E7EB] bg-white p-3.5"
                    >
                      <div className="h-2.5 w-2.5 rounded-full bg-[#0066FF] shrink-0" />
                      <div>
                        <div className="text-sm font-bold text-[#111827]">
                          {stat.value}
                        </div>
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                          {stat.label}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 text-xs font-medium text-[#6B7280]">
                Direct response within 24 hours · 100% confidential
              </div>
            </div>

            {/* Right Side: Form */}
            <div className="lg:col-span-7 flex flex-col justify-between p-5 sm:p-8">
              {/* Mobile & Desktop Header */}
              <div className="mb-5 flex items-start justify-between gap-4 border-b border-[#E5E7EB] pb-4 lg:border-b-0 lg:pb-0">
                <div>
                  <span className="section-badge mb-2 lg:hidden">
                    FREE CONSULTATION
                  </span>
                  <h3 className="text-xl font-extrabold text-[#111827] sm:text-2xl">
                    Request a Free Quote
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#6B7280] sm:text-sm">
                    Tell us about your project and our engineering team will get
                    back to you.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleResetAndClose}
                  aria-label="Close modal"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#6B7280] hover:border-indigo-300 hover:text-[#4F46E5] transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {isSubmitted ? (
                <div className="my-auto flex flex-col items-center justify-center py-10 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200">
                    <CheckCircle2 size={28} />
                  </div>
                  <h4 className="mb-2 text-xl font-bold text-[#111827]">
                    Quote Request Received
                  </h4>
                  <p className="mb-6 max-w-sm text-sm font-medium text-[#6B7280]">
                    Thank you! Our solution architect will reach out to you
                    within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="glow-btn-primary w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white border-0 cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-1 flex-col justify-between gap-4"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <ModalInput
                      label="Full Name *"
                      icon={<User size={16} />}
                      type="text"
                      id="modal-name"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleChange}
                      error={errors.name}
                    />
                    <ModalInput
                      label="Company Name *"
                      icon={<Building size={16} />}
                      type="text"
                      id="modal-company"
                      placeholder="Acme Corp"
                      value={formData.company}
                      onChange={handleChange}
                      error={errors.company}
                    />
                    <ModalInput
                      label="Work Email *"
                      icon={<Mail size={16} />}
                      type="email"
                      id="modal-email"
                      placeholder="john@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      error={errors.email}
                    />
                    <ModalInput
                      label="Contact Number *"
                      icon={<Phone size={16} />}
                      type="tel"
                      id="modal-phone"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={handleChange}
                      error={errors.phone}
                    />
                  </div>

                  {errors.submit && (
                    <p className="text-xs font-semibold text-red-600">
                      {errors.submit}
                    </p>
                  )}

                  <div className="mt-2 flex flex-col-reverse gap-2.5 border-t border-[#E5E7EB] pt-4 sm:flex-row sm:justify-end">
                    <button
                      type="button"
                      onClick={handleResetAndClose}
                      className="w-full sm:w-auto rounded-[10px] border border-[#E5E7EB] bg-white px-5 py-3 text-sm font-semibold text-[#374151] hover:bg-[#F5F6F8] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="glow-btn-primary inline-flex w-full sm:w-auto items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white border-0 cursor-pointer disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          Request a Free Quote
                          <ArrowRight size={16} strokeWidth={2.5} />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </dialog>
      )}
    </AnimatePresence>
  );
}

function ModalInput({
  label,
  icon,
  type,
  id,
  placeholder,
  value,
  onChange,
  error,
}: {
  label: string;
  icon: React.ReactNode;
  type: string;
  id: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="text-xs font-semibold text-[#374151]">
          {label}
        </label>
        {error && (
          <span className="text-[11px] font-semibold text-red-600">
            {error}
          </span>
        )}
      </div>
      <div className="relative">
        <div className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
          {icon}
        </div>
        <input
          type={type}
          id={id}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`h-11 w-full rounded-[10px] border bg-[#F5F6F8]/60 pl-10 pr-3.5 text-sm font-medium text-[#111827] placeholder:text-[#9CA3AF] outline-none transition-all focus:bg-white ${
            error
              ? "border-red-500 focus:ring-2 focus:ring-red-500/15"
              : "border-[#E5E7EB] focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-500/15"
          }`}
        />
      </div>
    </div>
  );
}
