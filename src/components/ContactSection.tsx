"use client";

import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import { PHOTOGRAPHER } from "@/data/photographer";
import { cn } from "@/lib/utils";

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    text?: string;
    mailtoUrl?: string;
  }>({ type: "idle" });

  const [copiedEmail, setCopiedEmail] = useState(false);

  const validateClient = (): FieldErrors => {
    const nextErrors: FieldErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      nextErrors.message = "Please enter a message of at least 10 characters.";
    }
    return nextErrors;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PHOTOGRAPHER.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback: ignore if clipboard API unavailable
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus({ type: "idle" });

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setStatus({
        type: "error",
        text: "Please check the required fields before sending.",
      });
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      const data = (await response.json()) as {
        ok: boolean;
        message?: string;
        fieldErrors?: FieldErrors;
        mailtoUrl?: string;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setStatus({
          type: "error",
          text:
            data.message ??
            "Could not prepare your enquiry. Please email directly.",
        });
        return;
      }

      setStatus({
        type: "success",
        text:
          data.message ??
          "Enquiry prepared. Opening your email application to send.",
        mailtoUrl: data.mailtoUrl,
      });

      if (data.mailtoUrl) {
        const link = document.createElement("a");
        link.href = data.mailtoUrl;
        link.click();
      }
    } catch {
      const fallbackSubject = encodeURIComponent(
        subject.trim()
          ? `Portfolio Enquiry (${subject.trim()}) — ${name.trim()}`
          : `Portfolio Enquiry from ${name.trim()}`
      );
      const fallbackBody = encodeURIComponent(
        `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
      );
      const fallbackUrl = `mailto:${PHOTOGRAPHER.email}?subject=${fallbackSubject}&body=${fallbackBody}`;
      setStatus({
        type: "success",
        text: "Direct mail server is unavailable—use the email link below to open your pre-filled message.",
        mailtoUrl: fallbackUrl,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-b border-white/[0.08] bg-[#080808] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Direct Contact Details */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.04 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-[11px] tracking-[0.28em] text-[#c8a97e] uppercase">
              07 / Correspondence
            </p>
            <h2
              id="contact-heading"
              className="mt-3 font-serif text-4xl leading-[1.05] font-light tracking-[-0.02em] text-[#f4f1ea] sm:text-5xl lg:text-6xl"
            >
              Get in Touch
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#a39e93] sm:text-base">
              For conversations about photography, visual collaborations, or
              sharing thoughts on a frame, reach out directly by email or
              Instagram.
            </p>

            <dl className="mt-10 divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
              <div className="py-5">
                <dt className="font-mono text-[10px] tracking-[0.22em] text-[#6e6a61] uppercase">
                  Photographer
                </dt>
                <dd className="mt-1.5 font-serif text-2xl text-[#f4f1ea]">
                  {PHOTOGRAPHER.name}
                </dd>
              </div>

              <div className="py-5">
                <dt className="font-mono text-[10px] tracking-[0.22em] text-[#6e6a61] uppercase">
                  Location
                </dt>
                <dd className="mt-1.5 text-base text-[#d6d2c8]">
                  {PHOTOGRAPHER.location}
                </dd>
              </div>

              <div className="py-5">
                <dt className="font-mono text-[10px] tracking-[0.22em] text-[#6e6a61] uppercase">
                  Email
                </dt>
                <dd className="mt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PHOTOGRAPHER.email}`}
                    className="inline-flex min-h-[44px] items-center gap-2 text-base text-[#f4f1ea] underline decoration-[#c8a97e]/50 underline-offset-4 transition-colors hover:text-[#c8a97e]"
                  >
                    <Mail className="h-4 w-4 text-[#c8a97e]" aria-hidden="true" />
                    <span>{PHOTOGRAPHER.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex min-h-[38px] items-center gap-1.5 border border-white/15 px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#a39e93] uppercase transition-colors hover:border-[#c8a97e] hover:text-[#f4f1ea]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3 text-[#c8a97e]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </dd>
              </div>

              <div className="py-5">
                <dt className="font-mono text-[10px] tracking-[0.22em] text-[#6e6a61] uppercase">
                  Instagram
                </dt>
                <dd className="mt-1.5">
                  <a
                    href={PHOTOGRAPHER.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 text-base text-[#f4f1ea] underline decoration-[#c8a97e]/50 underline-offset-4 transition-colors hover:text-[#c8a97e]"
                  >
                    <span>{PHOTOGRAPHER.instagramHandle}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>
          </motion.div>

          {/* Enquiry Form with Validation & Honest Mailto Fallback */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.04 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="border border-white/[0.09] bg-[#0e0e0e] p-6 sm:p-10 lg:col-span-7"
          >
            <div className="border-b border-white/[0.08] pb-5">
              <h3 className="font-serif text-2xl font-normal text-[#f4f1ea] sm:text-3xl">
                Send an Enquiry
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#a39e93]">
                This form validates your note and prepares a direct email draft
                to {PHOTOGRAPHER.email} using your mail client (no third-party
                mail server is connected).
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] tracking-[0.18em] text-[#a39e93] uppercase"
                  >
                    Name <span className="text-[#c8a97e]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? "contact-name-error" : undefined
                    }
                    placeholder="Your name"
                    className={cn(
                      "mt-2 min-h-[46px] w-full border bg-[#080808] px-4 py-3 text-sm text-[#f4f1ea] placeholder-[#6e6a61] transition-colors focus:outline-none",
                      errors.name
                        ? "border-red-400/70"
                        : "border-white/15 focus:border-[#c8a97e]"
                    )}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] tracking-[0.18em] text-[#a39e93] uppercase"
                  >
                    Email <span className="text-[#c8a97e]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "contact-email-error" : undefined
                    }
                    placeholder="you@example.com"
                    className={cn(
                      "mt-2 min-h-[46px] w-full border bg-[#080808] px-4 py-3 text-sm text-[#f4f1ea] placeholder-[#6e6a61] transition-colors focus:outline-none",
                      errors.email
                        ? "border-red-400/70"
                        : "border-white/15 focus:border-[#c8a97e]"
                    )}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-xs text-red-400"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[11px] tracking-[0.18em] text-[#a39e93] uppercase"
                >
                  Subject / Genre (Optional)
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g., Street photography, Collaboration, Feedback"
                  className="mt-2 min-h-[46px] w-full border border-white/15 bg-[#080808] px-4 py-3 text-sm text-[#f4f1ea] placeholder-[#6e6a61] transition-colors focus:border-[#c8a97e] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] tracking-[0.18em] text-[#a39e93] uppercase"
                >
                  Message <span className="text-[#c8a97e]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "contact-message-error" : undefined
                  }
                  placeholder="Write your message here..."
                  className={cn(
                    "mt-2 w-full border bg-[#080808] px-4 py-3 text-sm leading-relaxed text-[#f4f1ea] placeholder-[#6e6a61] transition-colors focus:outline-none",
                    errors.message
                      ? "border-red-400/70"
                      : "border-white/15 focus:border-[#c8a97e]"
                  )}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-xs text-red-400"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {status.type !== "idle" && (
                <div
                  role={status.type === "error" ? "alert" : "status"}
                  className={cn(
                    "border p-4 text-xs leading-relaxed",
                    status.type === "error"
                      ? "border-red-400/40 bg-red-950/25 text-red-200"
                      : "border-[#c8a97e]/50 bg-[#c8a97e]/10 text-[#f4f1ea]"
                  )}
                >
                  <p>{status.text}</p>
                  {status.mailtoUrl && (
                    <a
                      href={status.mailtoUrl}
                      className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.16em] text-[#c8a97e] uppercase underline underline-offset-4"
                    >
                      <span>Open pre-filled email draft</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[48px] items-center gap-3 border border-[#f4f1ea] bg-[#f4f1ea] px-7 py-3 text-xs font-medium tracking-[0.2em] text-[#080808] uppercase transition-colors duration-300 hover:border-[#c8a97e] hover:bg-[#c8a97e] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{submitting ? "Preparing..." : "Send Enquiry"}</span>
                </button>

                <span className="font-mono text-[10px] tracking-[0.18em] text-[#6e6a61] uppercase">
                  Direct mailto fallback enabled
                </span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
