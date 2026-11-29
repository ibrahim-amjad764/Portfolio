"use client";
// ─── components/Footer.jsx ─────────────────────────────────────────────────
// Editorial footer: hairline top, mono meta, ghost wordmark, square controls.

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Mail, Twitter, ArrowUp, Eye } from "lucide-react";
import { useApp } from "../lib/AppContext";
import { HoverPeek } from "./ui/link-preview";

export default function Footer({ data }) {
  const { viewCount, template } = useApp();
  const isDarkDev = template === "dark-dev";
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const socials = [
    { href: data.github, label: "GitHub", icon: Github },
    { href: data.linkedin, label: "LinkedIn", icon: Linkedin },
    { href: data.twitter, label: "Twitter", icon: Twitter },
    { href: `mailto:${data.email}`, label: "Email", icon: Mail },
  ].filter((s) => s.href);

  const year = new Date().getFullYear();

  return (
    <>
      <footer
        className="border-t border-[var(--portfolio-border)] relative overflow-hidden"
        aria-label="Site footer"
      >
        <div className="container-max px-4 sm:px-6 lg:px-8 pt-10 pb-6 relative z-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
            {/* Left — copyright */}
            <p
              className={`font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[var(--portfolio-muted)] text-center sm:text-left
              ${isDarkDev ? "" : ""}`}
            >
              © {year} {data.name} — All rights reserved
            </p>

            {/* Centre — view count */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-2 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] border border-[var(--portfolio-border)] text-[var(--portfolio-muted)]"
              aria-label={`${viewCount.toLocaleString()} portfolio views`}
            >
              <Eye size={11} aria-hidden="true" />
              <span>{viewCount.toLocaleString()} views</span>
            </motion.div>

            {/* Right — social links */}
            <nav aria-label="Social media links">
              <ul className="flex items-center gap-2.5" role="list">
                {socials.map(({ href, label, icon: Icon }) => (
                  <li key={label}>
                    {href.startsWith("mailto:") ? (
                      <motion.a
                        href={href}
                        target="_self"
                        aria-label={label}
                        title={label}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.92 }}
                        className="w-9 h-9 flex items-center justify-center rounded-[2px] border border-[var(--portfolio-border)] text-[var(--portfolio-muted)] hover:text-[var(--portfolio-accent)] hover:border-[var(--portfolio-accent)] transition-colors duration-200"
                      >
                        <Icon size={14} aria-hidden="true" />
                      </motion.a>
                    ) : (
                      <HoverPeek url={href} className="block">
                        <motion.a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={label}
                          title={label}
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.92 }}
                          className="w-9 h-9 flex items-center justify-center rounded-[2px] border border-[var(--portfolio-border)] text-[var(--portfolio-muted)] hover:text-[var(--portfolio-accent)] hover:border-[var(--portfolio-accent)] transition-colors duration-200"
                        >
                          <Icon size={14} aria-hidden="true" />
                        </motion.a>
                      </HoverPeek>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Ghost wordmark — decorative */}
        <div className="container-max px-4 sm:px-6 lg:px-8 relative z-0" aria-hidden="true">
          <p
            className="font-display font-medium leading-[0.85] text-center select-none pointer-events-none"
            style={{
              fontSize: "clamp(3rem, 10.5vw, 10rem)",
              color: "transparent",
              WebkitTextStroke: "1px var(--portfolio-border)",
              opacity: 0.6,
              marginBottom: "-0.22em",
            }}
          >
            {data.name}
          </p>
        </div>
      </footer>

      {/* Back to top — square hairline control */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 16 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
            className="fixed bottom-6 right-6 z-30 w-11 h-11 flex items-center justify-center rounded-[2px] border border-[var(--portfolio-border-strong)] bg-[var(--portfolio-card)] text-[var(--portfolio-muted)] hover:text-[var(--portfolio-accent)] hover:border-[var(--portfolio-accent)] transition-colors duration-200"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.92 }}
          >
            <ArrowUp size={18} aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
