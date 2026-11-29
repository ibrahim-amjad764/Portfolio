"use client";

// ─── components/HeroSection.jsx ────────────────────────────────────────────
// Editorial Monograph hero — asymmetric 12-col composition.
// Decorative layers removed: single grain texture + hairline grid only.

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import TypewriterText from "./TypewriterText";
import { useApp } from "../lib/AppContext";
import BlurTextAnimation from "./ui/BlurTextAnimation";

/**
 * Character-by-character entrance animation (preserved).
 */
const nameRevealContainer = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.08,
      staggerChildren: 0.055,
    },
  },
};

const nameRevealLetter = {
  hidden: {
    opacity: 0,
    y: "120%",
    scale: 0.94,
    filter: "blur(16px)",
  },
  visible: {
    opacity: 1,
    y: "0%",
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 1,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

function NameReveal({ children, className = "" }) {
  return (
    <motion.span
      className={`inline-flex flex-wrap ${className}`}
      variants={nameRevealContainer}
      initial="hidden"
      animate="visible"
    >
      {Array.from(children).map((char, index) => (
        <span key={`${char}-${index}`} className="inline-block overflow-hidden">
          <motion.span className="inline-block" variants={nameRevealLetter}>
            {char === " " ? "\u00A0" : char}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

export default function HeroSection({ data }) {
  const { template } = useApp();
  const isDarkDev = template === "dark-dev";

  /**
   * Changing this key restarts the character reveal animation.
   */
  const [nameKey, setNameKey] = useState(0);

  /**
   * ==========================================================
   * SCROLL HELPERS (unchanged behavior)
   * ==========================================================
   */
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: {
      opacity: 0,
      y: 28,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const nameParts = data.name.split(" ");
  const firstName = nameParts[0] ?? data.name;
  const lastName = nameParts.slice(1).join(" ") || "";

  return (
    <section
      id="hero"
      className="
        relative
        flex
        min-h-screen
        flex-col
        overflow-hidden
      "
      aria-label="Hero section"
    >
      {/* ── Signature texture: fine grain (static, non-interactive) ── */}
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-gradient" aria-hidden="true" />

      {/* ── Registration marks — print-proof corner ticks ──────────── */}
      <div className="hero-regmarks" aria-hidden="true">
        <span className="reg-tl" />
        <span className="reg-tr" />
        <span className="reg-bl" />
        <span className="reg-br" />
      </div>

      {/* ── Top meta strip ─────────────────────────────────────────── */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative z-10 container-max px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28"
      >
        <motion.div
          variants={item}
          className="
            flex
            items-center
            justify-between
            gap-4
            border-y
            border-[var(--portfolio-border)]
            py-3
            font-mono
            text-[10px]
            sm:text-[11px]
            uppercase
            tracking-[0.18em]
            text-[var(--portfolio-muted)]
          "
        >
          <span>Portfolio — Vol. 01</span>
          <span className="hidden sm:inline">{data.location}</span>
          <span className="text-[var(--portfolio-accent)]">Available for work</span>
        </motion.div>

        {/* ── Main asymmetric grid ─────────────────────────────────── */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-10">
          {/* Left — display name */}
          <motion.div
            variants={item}
            onHoverStart={() => setNameKey((key) => key + 1)}
            className="lg:col-span-8"
          >
            <h1
              className={`
                font-display
                font-medium
                leading-[0.95]
                tracking-[-0.02em]
                text-[clamp(3rem,12vw,8.5rem)]
                ${isDarkDev ? "font-mono" : ""}
              `}
              aria-label={data.name}
            >
              <span className="block overflow-hidden">
                <NameReveal key={`a-${nameKey}`}>{firstName}</NameReveal>
              </span>
              {lastName && (
                <span className="block overflow-hidden">
                  <NameReveal key={`b-${nameKey}`} className="text-outline">
                    {lastName}
                  </NameReveal>
                </span>
              )}
            </h1>

            {/* Cycling role line — mono meta */}
            <motion.p
              variants={item}
              className="mt-5 font-mono text-xs sm:text-sm tracking-[0.14em] uppercase text-[var(--portfolio-accent)]"
            >
              <span aria-hidden="true">&gt;&nbsp;</span>
              <TypewriterText phrases={data.taglines} interval={3000} />
            </motion.p>
          </motion.div>

          {/* Right rail — bio + CTAs */}
          <motion.div
            variants={item}
            className="lg:col-span-4 lg:pb-3"
          >
            <p className="text-[var(--portfolio-muted)] text-sm sm:text-base leading-relaxed max-w-md">
              <BlurTextAnimation
                text={`${data.bio.slice(0, 200).trim()}…`}
                inline
                loop={false}
                startVisible={false}
                maxBlur={8}
                baseDuration={1.8}
                textColor=""
                fontSize=""
                fontFamily=""
              />
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
              <button
                type="button"
                onClick={scrollToProjects}
                className="btn-accent"
                aria-label="View my projects"
              >
                Selected work
                <ArrowRight size={15} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={scrollToContact}
                className="u-link font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--portfolio-text)] hover:text-[var(--portfolio-accent)] transition-colors"
                aria-label="Get in touch"
              >
                Get in touch
                <ArrowUpRight size={13} className="inline ml-1 -mt-0.5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* ── Bottom strip ──────────────────────────────────────────── */}
        <motion.div
          variants={item}
          className="
            flex
            items-center
            justify-between
            gap-4
            border-t
            border-[var(--portfolio-border)]
            py-4
          "
        >
          <button
            type="button"
            onClick={scrollToAbout}
            aria-label="Scroll to About section"
            className="
              flex
              items-center
              gap-3
              font-mono
              text-[10px]
              uppercase
              tracking-[0.22em]
              text-[var(--portfolio-muted)]
              hover:text-[var(--portfolio-accent)]
              transition-colors
              duration-200
            "
          >
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
              className="inline-flex"
            >
              <ArrowDown size={14} strokeWidth={1.5} aria-hidden="true" />
            </motion.span>
            Scroll
          </button>

          {/* Social links */}
          <div className="flex items-center gap-3">
            {data.github && (
              <SocialLink href={data.github} label="GitHub profile">
                <Github size={16} />
              </SocialLink>
            )}
            {data.linkedin && (
              <SocialLink href={data.linkedin} label="LinkedIn profile">
                <Linkedin size={16} />
              </SocialLink>
            )}
            {data.email && (
              <SocialLink href={`mailto:${data.email}`} label="Send email">
                <Mail size={16} />
              </SocialLink>
            )}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

/**
 * Social link — square hairline button.
 */
function SocialLink({ href, label, children }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className="
        flex
        h-9
        w-9
        items-center
        justify-center
        rounded-[2px]
        border
        border-[var(--portfolio-border)]
        text-[var(--portfolio-muted)]
        transition-colors
        duration-200
        hover:border-[var(--portfolio-accent)]
        hover:text-[var(--portfolio-accent)]
      "
    >
      {children}
    </motion.a>
  );
}
