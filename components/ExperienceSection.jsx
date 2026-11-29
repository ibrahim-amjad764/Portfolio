"use client";
// ─── components/ExperienceSection.jsx ──────────────────────────────────────
// Editorial ledger: mono date rail + display role + hairline-separated points.

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import FadeInSection from "./FadeInSection";
import { useApp } from "../lib/AppContext";

function ExperienceRow({ exp, index }) {
  const { template } = useApp();
  const isDarkDev = template === "dark-dev";

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 border-b border-[var(--portfolio-border)] last:border-b-0"
    >
      {/* Left rail — mono meta */}
      <div className="md:col-span-4">
        <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[var(--portfolio-accent)]">
          {exp.duration}
        </p>
        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--portfolio-muted)]">
          {exp.location}
        </p>
        <span className="mt-3 inline-block px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] border border-[var(--portfolio-border)] text-[var(--portfolio-muted)]">
          {exp.type}
        </span>
      </div>

      {/* Right — role + company + points */}
      <div className="md:col-span-8">
        <h3
          className={`font-display text-2xl sm:text-3xl font-medium text-[var(--portfolio-text)] leading-tight
          ${isDarkDev ? "font-mono" : ""}`}
        >
          {exp.role}
        </h3>

        <div className="mt-1.5 flex items-center gap-2 flex-wrap">
          {exp.companyUrl ? (
            <a
              href={exp.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${exp.company} website`}
              className="u-link text-[var(--portfolio-accent)] font-semibold text-sm inline-flex items-center gap-1.5"
            >
              {exp.company}
              <ExternalLink size={11} aria-hidden="true" />
            </a>
          ) : (
            <span className="text-[var(--portfolio-accent)] font-semibold text-sm">
              {exp.company}
            </span>
          )}
        </div>

        <ul
          className="mt-5 space-y-2.5"
          aria-label={`Responsibilities at ${exp.company}`}
        >
          {exp.points.map((point, i) => (
            <li key={i} className="flex items-start gap-3">
              <span
                className="mt-[0.55em] w-3 h-px flex-shrink-0 bg-[var(--portfolio-accent)]"
                aria-hidden="true"
              />
              <span
                className={`text-sm text-[var(--portfolio-muted)] leading-relaxed
                ${isDarkDev ? "font-mono text-xs" : ""}`}
              >
                {point}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

export default function ExperienceSection({ experience = [] }) {
  const { template } = useApp();
  const isDarkDev = template === "dark-dev";

  return (
    <section
      id="experience"
      className="section-padding"
      aria-label="Work experience"
    >
      <div className="container-max relative">
        {/* Ghost numeral */}
        <span className="ghost-num" aria-hidden="true">
          04
        </span>

        {/* Section marker */}
        <FadeInSection>
          <div className="sec-marker relative z-10">
            <span className="sec-index">04</span>
            <h2 className="sec-title">Experience</h2>
            <span className="sec-rule" aria-hidden="true" />
            <span className="sec-sub">{experience.length} roles</span>
          </div>
        </FadeInSection>

        <FadeInSection delay={0.1} className="relative z-10 max-w-5xl">
          <div className="border-t border-[var(--portfolio-border)]">
            {experience.map((exp, i) => (
              <ExperienceRow key={exp.id} exp={exp} index={i} />
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
