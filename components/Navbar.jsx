"use client";

// ─── components/Navbar.jsx ─────────────────────────────────────────────────

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import TemplateSwitcher from "./TemplateSwitcher";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ name = "PortifyAI" }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  // ── Scroll detection ───────────────────────────────────────────────────
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // ── Active section via IntersectionObserver ─────────────────────────────
  // IMPORTANT:
  // Scroll behavior remains exactly the same as your original code.
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.replace("#", ""));

    const observers = sectionIds.map((id) => {
      const element = document.getElementById(id);

      if (!element) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        {
          rootMargin: "-40% 0px -55% 0px",
        },
      );

      observer.observe(element);

      return observer;
    });

    return () => {
      observers.forEach((observer) => observer?.disconnect());
    };
  }, []);

  // ── Lock body scroll when mobile menu is open ───────────────────────────
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // ── Smooth navigation ──────────────────────────────────────────────────
  const handleNavClick = (href) => {
    setMobileOpen(false);

    const element = document.querySelector(href);

    element?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const brandInitials = name.slice(0, 2).toUpperCase();

  return (
    <>
      {/* ──────────────────────────────────────────────────────────────────
            NAVBAR — editorial hairline bar
        ────────────────────────────────────────────────────────────────── */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.5,
          ease: "easeOut",
        }}
        className={`
            fixed
            top-0
            left-0
            right-0
            z-40
            transition-all
            duration-300
            border-b
            border-[var(--portfolio-border)]
            ${scrolled ? "nav-scrolled" : "bg-[var(--portfolio-bg)]/70 backdrop-blur-md"}
          `}
      >
        <nav
          className="
              container-max
              flex
              items-center
              justify-between
              h-16
              px-4
              sm:px-6
              lg:px-8
            "
          aria-label="Main navigation"
        >
          {/* ── Brand ──────────────────────────────────────────────────── */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#hero");
            }}
            className="
                flex
                items-center
                gap-3
                group
              "
            aria-label="Back to top"
          >
            <span
              className="
                  w-8
                  h-8
                  rounded-[2px]
                  flex
                  items-center
                  justify-center
                  text-[11px]
                  font-bold
                  font-mono
                  tracking-tight
                  text-white
                  transition-colors
                  duration-200
                  group-hover:bg-[var(--portfolio-accent)]
                "
              style={{
                background: "var(--portfolio-accent)",
              }}
              aria-hidden="true"
            >
              {brandInitials}
            </span>

            <span className="font-display text-lg tracking-tight text-[var(--portfolio-text)]">
              {name}
            </span>
          </a>

          {/* ── Desktop Links — mono index nav with hairline active rule ── */}
          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link, i) => {
              const id = link.href.replace("#", "");
              const isActive = activeSection === id;

              return (
                <div key={link.href} className="relative">
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className={`
                        relative
                        flex
                        items-baseline
                        gap-1.5
                        py-2
                        font-mono
                        text-[11px]
                        uppercase
                        tracking-[0.18em]
                        transition-colors
                        duration-200
                        whitespace-nowrap
                        ${
                          isActive
                            ? "text-[var(--portfolio-text)]"
                            : "text-[var(--portfolio-muted)] hover:text-[var(--portfolio-text)]"
                        }
                      `}
                  >
                    <span
                      className="text-[9px] text-[var(--portfolio-accent)]"
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{link.label}</span>

                    {/* ── Animated Active Underline ─────────────────── */}
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="
                            absolute
                            left-0
                            right-0
                            -bottom-0.5
                            h-[2px]
                            bg-[var(--portfolio-accent)]
                          "
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 34,
                        }}
                      />
                    )}
                  </a>
                </div>
              );
            })}
          </div>

          {/* ── Controls ───────────────────────────────────────────────── */}
          <div className="flex items-center gap-2">
            <ThemeToggle />

            <TemplateSwitcher />

            {/* ── Hamburger — mobile only ─────────────────────────────── */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className="
                  lg:hidden
                  flex
                  items-center
                  justify-center
                  w-10
                  h-10
                  rounded-[2px]
                  border
                  border-[var(--portfolio-border)]
                  bg-transparent
                  text-[var(--portfolio-muted)]
                  hover:text-[var(--portfolio-accent)]
                  hover:border-[var(--portfolio-accent)]
                  transition-colors
                  duration-200
                "
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </motion.button>
          </div>
        </nav>
      </motion.header>

      {/* ──────────────────────────────────────────────────────────────────
            MOBILE OVERLAY MENU — editorial index list
        ────────────────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.25,
            }}
            className="nav-overlay lg:hidden"
          >
            {/* ── Close button ────────────────────────────────────────── */}
            <button
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="
                  absolute
                  top-5
                  right-4
                  w-10
                  h-10
                  flex
                  items-center
                  justify-center
                  rounded-[2px]
                  border
                  border-[var(--portfolio-border)]
                  text-[var(--portfolio-muted)]
                "
            >
              <X size={20} />
            </button>

            {/* ── Brand ────────────────────────────────────────────────── */}
            <p
              className="
                  absolute
                  top-5
                  left-4
                  font-display
                  text-xl
                  text-[var(--portfolio-text)]
                "
            >
              {name}
            </p>

            {/* ── Mobile Links ────────────────────────────────────────── */}
            <ul
              className="
                  flex
                  flex-col
                  items-stretch
                  w-full
                  max-w-md
                  px-8
                "
              role="list"
            >
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{
                    opacity: 0,
                    y: 24,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.05 + i * 0.07,
                    duration: 0.4,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="w-full"
                >
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="
                        flex
                        items-baseline
                        gap-4
                        w-full
                        py-4
                        font-display
                        text-4xl
                        sm:text-5xl
                        font-medium
                        text-[var(--portfolio-text)]
                        hover:text-[var(--portfolio-accent)]
                        transition-colors
                        duration-200
                        border-b
                        border-[var(--portfolio-border)]
                      "
                  >
                    <span
                      className="font-mono text-xs text-[var(--portfolio-accent)]"
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
