"use client";

// ─── components/SectionIndex.jsx ────────────────────────────────────────────
// Editorial "The Index" — fixed left rail, desktop only. Active section tracked
// via IntersectionObserver; click smooth-scrolls (reduced-motion safe via CSS).

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "hero", num: "00", label: "Top" },
  { id: "about", num: "01", label: "About" },
  { id: "skills", num: "02", label: "Capabilities" },
  { id: "projects", num: "03", label: "Selected Work" },
  { id: "experience", num: "04", label: "Experience" },
  { id: "contact", num: "05", label: "Contact" },
];

function IndexItem({ section, activeId, onNavigate }) {
  const isActive = activeId === section.id;

  return (
    <li>
      <a
        href={`#${section.id}`}
        onClick={onNavigate}
        aria-current={isActive ? "true" : undefined}
        className={`sec-index-link ${isActive ? "is-active" : ""}`}
      >
        <span className="sec-index-link-num" aria-hidden="true">
          {section.num}
        </span>
        <span className="sec-index-link-label">{section.label}</span>
      </a>
    </li>
  );
}

export default function SectionIndex() {
  const [activeId, setActiveId] = useState("hero");

  // Track which section occupies the viewport's reading band.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavigate = (event, id) => {
    // Respect reduced-motion: CSS handles scroll-behavior, but avoid
    // smooth scrolling if the user prefers reduced motion.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      event.preventDefault();
      document.getElementById(id)?.scrollIntoView({ behavior: "auto" });
    }
  };

  return (
    <nav className="section-index" aria-label="Section index">
      <p className="section-index-head" aria-hidden="true">
        Index
      </p>
      <ul className="section-index-list">
        {SECTIONS.map((section) => (
          <IndexItem
            key={section.id}
            section={section}
            activeId={activeId}
            onNavigate={(e) => handleNavigate(e, section.id)}
          />
        ))}
      </ul>
    </nav>
  );
}
