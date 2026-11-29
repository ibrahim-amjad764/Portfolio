"use client";
// ─── components/AboutSection.jsx ───────────────────────────────────────────
// Editorial layout: marker + asymmetric grid + oversized stat numerals.

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import FadeInSection from "./FadeInSection";
import { useApp } from "../lib/AppContext";

export default function AboutSection({ data }) {
  const { template } = useApp();
  const isDarkDev = template === "dark-dev";

  const stats = [
    { value: data.stats.projects, label: "Projects shipped" },
    { value: data.stats.yearsExperience, label: "Years of experience" },
    { value: data.stats.skillsCount, label: "Technologies mastered" },
  ];

  return (
    <section
      id="about"
      className="section-padding"
      aria-label="About me"
    >
      <div className="container-max relative">
        {/* Ghost numeral — signature scroll marker */}
        <span className="ghost-num" aria-hidden="true">
          01
        </span>

        {/* Section marker */}
        <FadeInSection>
          <div className="sec-marker relative z-10">
            <span className="sec-index">01</span>
            <h2 className="sec-title">About</h2>
            <span className="sec-rule" aria-hidden="true" />
            <span className="sec-sub">Who I am</span>
          </div>
        </FadeInSection>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start relative z-10">
          {/* Left — bio (7 cols) */}
          <FadeInSection direction="left" className="lg:col-span-7">
            <div className="space-y-6">
              <p
                className={`text-[var(--portfolio-text)] leading-relaxed text-base sm:text-lg
                  ${isDarkDev ? "font-mono text-sm sm:text-base" : ""}`}
                style={{ whiteSpace: "pre-line" }}
              >
                {data.bio}
              </p>

              {/* Highlights — mono ledger */}
              <ul className="mt-8 space-y-3 border-t border-[var(--portfolio-border)] pt-6" aria-label="Key highlights">
                {[
                  `Based in ${data.location}`,
                  `Open to remote & hybrid opportunities`,
                  `${data.stats.yearsExperience}+ years of professional experience`,
                  "Passionate about clean code & great UX",
                ].map((item) => (
                  <li
                    key={item}
                    className={`flex items-center gap-3 font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[var(--portfolio-muted)]
                      ${isDarkDev ? "" : ""}`}
                  >
                    <span className="text-[var(--portfolio-accent)]" aria-hidden="true">
                      →
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              {/* Resume — text-link style */}
              <div className="mt-8">
                <a
                  href="/𝓡𝓮𝓼𝓾𝓶𝓮.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download resume PDF"
                  className="u-link inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--portfolio-text)] hover:text-[var(--portfolio-accent)] transition-colors"
                >
                  <Download size={13} aria-hidden="true" />
                  Download résumé
                </a>
              </div>
            </div>
          </FadeInSection>

          {/* Right — stat numerals (5 cols) */}
          <FadeInSection direction="right" className="lg:col-span-5">
            <dl className="border-t border-[var(--portfolio-border)]">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="flex items-baseline justify-between gap-4 border-b border-[var(--portfolio-border)] py-5"
                >
                  <dt className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[var(--portfolio-muted)]">
                    {stat.label}
                  </dt>
                  <dd className="font-display text-5xl sm:text-6xl font-medium text-[var(--portfolio-text)] leading-none">
                    {stat.value}
                    <span className="text-[var(--portfolio-accent)]">+</span>
                  </dd>
                </motion.div>
              ))}
            </dl>

            {/* Marginalia note */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--portfolio-muted)]"
            >
              ☕ Powered by {data.stats.coffeePerDay} cups of coffee per day
            </motion.p>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}
