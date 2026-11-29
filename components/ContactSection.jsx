"use client";
// ─── components/ContactSection.jsx ─────────────────────────────────────────
// Editorial: giant display headline + hairline inputs + square accent submit.
// Form logic (react-hook-form / zod / fetch / toast) fully preserved.

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import {
  Mail,
  MapPin,
  Send,
  Loader2,
  Github,
  Linkedin,
  Twitter,
  Check,
} from "lucide-react";
import FadeInSection from "./FadeInSection";
import { useApp } from "../lib/AppContext";
import { HoverPeek } from "./ui/link-preview";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

function InputField({ id, label, error, count, children }) {
  return (
    <div className="wire-field flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-4">
        <label
          htmlFor={id}
          className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--portfolio-muted)]"
        >
          {label}
        </label>
        {typeof count === "number" && (
          <span className="wire-count font-mono text-[9px] tracking-[0.14em] text-[var(--portfolio-muted)]/70" aria-hidden="true">
            {String(count).padStart(3, "0")}
          </span>
        )}
      </div>
      {children}
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs text-red-400 font-medium"
          role="alert"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}

const inputClass = `
  w-full px-0 py-3 text-sm sm:text-base
  bg-transparent border-0 border-b border-[var(--portfolio-border-strong)]
  text-[var(--portfolio-text)] placeholder:text-[var(--portfolio-muted)]/60
  focus:outline-none focus:border-[var(--portfolio-accent)]
  transition-colors duration-200
  rounded-none
`;

export default function ContactSection({ data }) {
  const { template } = useApp();
  const isDarkDev = template === "dark-dev";
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const nameValue = watch("name") || "";
  const emailValue = watch("email") || "";
  const messageValue = watch("message") || "";

  const onSubmit = async (formData) => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const result = await res.json();

      if (res.ok && result.success) {
        toast.success(result.message || "Message sent successfully!", {
          description: "I'll get back to you within 24 hours.",
          duration: 5000,
        });
        setSent(true);
        reset();
      } else {
        toast.error(result.message || "Failed to send message.", {
          description: "Please try again or email me directly.",
          duration: 5000,
        });
      }
    } catch {
      toast.error("Network error. Please check your connection.", {
        description: `You can also email me at ${data.email}`,
        duration: 6000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const socials = [
    { href: data.github, label: "GitHub", icon: Github },
    { href: data.linkedin, label: "LinkedIn", icon: Linkedin },
    { href: data.twitter, label: "Twitter / X", icon: Twitter },
    {
      href: data.email ? `mailto:${data.email}` : "",
      label: "Gmail",
      icon: Mail,
    },
  ].filter((s) => s.href);

  return (
    <section
      id="contact"
      className="section-padding"
      aria-label="Contact"
    >
      <div className="container-max relative">
        {/* Ghost numeral */}
        <span className="ghost-num" aria-hidden="true">
          05
        </span>

        {/* Section marker */}
        <FadeInSection>
          <div className="sec-marker relative z-10">
            <span className="sec-index">05</span>
            <h2 className="sec-title">Contact</h2>
            <span className="sec-rule" aria-hidden="true" />
            <span className="sec-sub">Get in touch</span>
          </div>
        </FadeInSection>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start relative z-10">
          {/* ── Left: headline + direct contact (5 cols) ── */}
          <FadeInSection direction="left" className="lg:col-span-5">
            <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[var(--portfolio-text)] leading-[1.02]">
              Let&apos;s build
              <br />
              something{" "}
              <span className="italic text-[var(--portfolio-accent)]">worth</span>
              <br />
              shipping.
            </h3>

            <p className="mt-6 text-[var(--portfolio-muted)] text-base leading-relaxed max-w-sm">
              Have a project in mind or want to collaborate? I&apos;d love to
              hear from you.
            </p>

            <a
              href={`mailto:${data.email}`}
              className="u-link mt-8 inline-block font-mono text-xs sm:text-sm tracking-[0.06em] text-[var(--portfolio-text)] hover:text-[var(--portfolio-accent)] transition-colors break-all"
              aria-label={`Email ${data.email}`}
            >
              {data.email}
            </a>

            <div className="mt-8 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--portfolio-muted)]">
              <MapPin size={12} className="text-[var(--portfolio-accent)]" aria-hidden="true" />
              {data.location}
            </div>

            {/* Socials — hairline squares */}
            <div className="mt-8 flex flex-wrap gap-2.5">
              {socials.map(({ href, label, icon: Icon }) =>
                href.startsWith("mailto:") ? (
                  <a
                    key={label}
                    href={href}
                    aria-label={`Email ${data.email}`}
                    title={label}
                    className="w-10 h-10 flex items-center justify-center rounded-[2px] border border-[var(--portfolio-border)] text-[var(--portfolio-muted)] hover:text-[var(--portfolio-accent)] hover:border-[var(--portfolio-accent)] transition-colors duration-200"
                  >
                    <Icon size={16} aria-hidden="true" />
                  </a>
                ) : (
                  <HoverPeek key={label} url={href} className="block">
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${label} profile`}
                      className="w-10 h-10 flex items-center justify-center rounded-[2px] border border-[var(--portfolio-border)] text-[var(--portfolio-muted)] hover:text-[var(--portfolio-accent)] hover:border-[var(--portfolio-accent)] transition-colors duration-200"
                    >
                      <Icon size={16} aria-hidden="true" />
                    </a>
                  </HoverPeek>
                ),
              )}
            </div>

            {/* Availability — mono note */}
            <div className="mt-10 flex items-center gap-3">
              <span
                className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse flex-shrink-0"
                aria-hidden="true"
              />
              <p
                className={`font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-400 ${isDarkDev ? "" : ""}`}
              >
                Currently available for new projects
              </p>
            </div>
          </FadeInSection>

          {/* ── Right: form (7 cols) ── */}
          <FadeInSection direction="right" className="lg:col-span-7">
            {/* Transmission header — mono status strip */}
            <div className="wire-head flex items-center justify-between gap-4 pb-4 mb-8 border-b border-[var(--portfolio-border-strong)]">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--portfolio-muted)]">
                Tx // Incoming Transmission
              </p>
              <p
                className={`font-mono text-[10px] uppercase tracking-[0.18em] ${
                  sent
                    ? "text-emerald-400"
                    : isSubmitting
                      ? "text-[var(--portfolio-accent)]"
                      : "text-[var(--portfolio-muted)]"
                }`}
                role="status"
                aria-live="polite"
              >
                {isSubmitting
                  ? "Status: Transmitting"
                  : sent
                    ? "Status: Received"
                    : "Status: Ready"}
              </p>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              onChange={() => {
                if (sent) setSent(false);
              }}
              noValidate
              aria-label="Contact form"
              className="space-y-7"
            >
              <InputField
                id="name"
                label="Your Name"
                error={errors.name?.message}
                count={nameValue.length}
              >
                <input
                  id="name"
                  type="text"
                  placeholder="Alex Johnson"
                  autoComplete="name"
                  className={inputClass}
                  aria-invalid={!!errors.name}
                  {...register("name")}
                />
              </InputField>

              <InputField
                id="email"
                label="Email Address"
                error={errors.email?.message}
                count={emailValue.length}
              >
                <input
                  id="email"
                  type="email"
                  placeholder="alex@example.com"
                  autoComplete="email"
                  className={inputClass}
                  aria-invalid={!!errors.email}
                  {...register("email")}
                />
              </InputField>

              <InputField
                id="message"
                label="Message"
                error={errors.message?.message}
                count={messageValue.length}
              >
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Tell me about your project or just say hi..."
                  className={`${inputClass} resize-none`}
                  aria-invalid={!!errors.message}
                  {...register("message")}
                />
              </InputField>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  aria-label={isSubmitting ? "Sending message..." : "Send message"}
                  className="btn-accent disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                  ) : sent ? (
                    <Check size={15} aria-hidden="true" />
                  ) : (
                    <Send size={15} aria-hidden="true" />
                  )}
                  {isSubmitting
                    ? "Transmitting…"
                    : sent
                      ? "Sent"
                      : "Send message"}
                </button>
              </div>
            </form>

            {/* Inline success receipt — real state only, no fabricated refs */}
            {sent && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="wire-receipt mt-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-400"
                role="status"
              >
                <Check size={13} aria-hidden="true" />
                Message received — I&apos;ll get back to you within 24 hours.
              </motion.p>
            )}
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}
