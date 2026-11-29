"use client";
// ─── components/SkillsSection.jsx ──────────────────────────────────────────
// Skill Constellation: nodes on a coordinate field, grouped into category
// "belts" with hairline connectors. Hover/focus previews, tap pins (touch).
// All skill data, categories and proficiency values preserved.

import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Orbit } from "lucide-react";
import FadeInSection from "./FadeInSection";
import { useApp } from "../lib/AppContext";

const CATEGORIES = ["All", "Frontend", "Backend", "Tools"];
const BELT_ORDER = ["Frontend", "Backend", "Tools"];
const BELT_X = { Frontend: 24, Backend: 50, Tools: 76 };

// Deterministic per-skill jitter so the field feels hand-plotted, not gridded.
const jitterFor = (i) => ((i * 53) % 9) - 4;

/**
 * Compute node positions: one belt per category, nodes ranked by
 * proficiency along the vertical axis. Single-category filters center
 * the belt. Returns { nodes, polylines } for field + SVG connectors.
 */
function layoutConstellation(skills, activeCategory) {
  const single = activeCategory !== "All";
  const nodes = [];
  const polylines = [];

  BELT_ORDER.forEach((cat) => {
    const items = skills.filter(
      (s) => s.category?.trim().toLowerCase() === cat.toLowerCase(),
    );
    if (items.length === 0) return;

    const sorted = [...items].sort(
      (a, b) => (b.proficiency || 0) - (a.proficiency || 0),
    );
    const n = sorted.length;
    const beltX = single ? 50 : BELT_X[cat] ?? 50;
    const points = [];

    sorted.forEach((skill, rank) => {
      const globalIndex = skills.indexOf(skill);
      const y = n === 1 ? 50 : 12 + (rank * 76) / (n - 1);
      const x = beltX + jitterFor(globalIndex);
      nodes.push({ skill, x, y });
      points.push(`${x},${y}`);
    });

    polylines.push(points.join(" "));
  });

  return { nodes, polylines };
}

function SkillNode({ node, isActive, isPinned, onHover, onPin }) {
  const { skill, x, y } = node;
  const Icon = skill.icon;

  return (
    <button
      type="button"
      className={`skill-node ${isActive ? "is-active" : ""} ${
        isPinned ? "is-pinned" : ""
      }`}
      style={{ left: `${x}%`, top: `${y}%` }}
      onMouseEnter={() => onHover(skill.id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(skill.id)}
      onBlur={() => onHover(null)}
      onClick={() => onPin(skill.id)}
      aria-pressed={isPinned}
      aria-label={`${skill.name}, ${skill.category}, proficiency ${skill.proficiency} percent`}
    >
      <span className="skill-node-dot" aria-hidden="true" />
      {Icon && (
        <Icon className="skill-node-icon" size={15} aria-hidden="true" />
      )}
      <span className="skill-node-name">{skill.name}</span>
      <span
        className="skill-node-signal"
        style={{ width: `${skill.proficiency}%` }}
        aria-hidden="true"
      />
    </button>
  );
}

function SpecimenReadout({ skill, projects }) {
  if (!skill) {
    return (
      <div className="skill-readout is-empty">
        <Orbit size={14} aria-hidden="true" />
        <p>Inspect a node — hover, keyboard focus, or tap to pin.</p>
      </div>
    );
  }

  const Icon = skill.icon;
  const seenIn = (projects || []).filter((p) =>
    p.tech?.includes(skill.name),
  ).length;

  return (
    <div className="skill-readout" aria-live="polite">
      <div className="skill-readout-head">
        {Icon && <Icon size={16} aria-hidden="true" />}
        <p className="skill-readout-name">{skill.name}</p>
        <span className="skill-readout-cat">{skill.category}</span>
      </div>
      <div className="skill-readout-meter">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--portfolio-muted)]">
          Proficiency
        </span>
        <span className="font-mono text-[11px] text-[var(--portfolio-accent)]">
          {skill.proficiency}/100
        </span>
      </div>
      <div
        className="skill-readout-track"
        role="progressbar"
        aria-valuenow={skill.proficiency}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${skill.name} proficiency`}
      >
        <span
          className="skill-readout-fill"
          style={{ width: `${skill.proficiency}%` }}
        />
      </div>
      {seenIn > 0 && (
        <p className="skill-readout-seen font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--portfolio-muted)]">
          Seen in {seenIn} project{seenIn === 1 ? "" : "s"}
        </p>
      )}
    </div>
  );
}

export default function SkillsSection({ skills = [], projects = [] }) {
  const { template } = useApp();
  const isDarkDev = template === "dark-dev";
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredId, setHoveredId] = useState(null);
  const [pinnedId, setPinnedId] = useState(null);

  const { ref } = useInView({ triggerOnce: true, rootMargin: "-80px" });

  const uniqueSkills = Array.from(
    new Map(
      skills.map((skill) => [
        `${skill.name?.trim().toLowerCase()}-${skill.category?.trim().toLowerCase()}`,
        skill,
      ]),
    ).values(),
  );

  const filtered =
    activeCategory === "All"
      ? uniqueSkills
      : uniqueSkills.filter(
          (skill) =>
            skill.category?.trim().toLowerCase() ===
            activeCategory.trim().toLowerCase(),
        );

  const { nodes, polylines } = layoutConstellation(filtered, activeCategory);
  const byId = new Map(uniqueSkills.map((s) => [s.id, s]));
  const activeSkill =
    (pinnedId && byId.get(pinnedId)) ||
    (hoveredId && byId.get(hoveredId)) ||
    null;

  const handlePin = (id) => {
    setPinnedId((prev) => (prev === id ? null : id));
    setHoveredId(null);
  };

  return (
    <section
      id="skills"
      className="section-padding"
      aria-label="Skills"
    >
      <div className="container-max relative" ref={ref}>
        {/* Ghost numeral */}
        <span className="ghost-num" aria-hidden="true">
          02
        </span>

        {/* Section marker */}
        <FadeInSection>
          <div className="sec-marker relative z-10">
            <span className="sec-index">02</span>
            <h2 className="sec-title">Capabilities</h2>
            <span className="sec-rule" aria-hidden="true" />
            <span className="sec-sub">Skills &amp; technologies</span>
          </div>
        </FadeInSection>

        {/* Filter tabs — mono text tabs with accent underline */}
        <FadeInSection delay={0.1} className="relative z-10">
          <div
            className="flex flex-wrap items-center gap-x-7 gap-y-3 mb-10"
            role="tablist"
            aria-label="Filter skills by category"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(cat);
                    setPinnedId(null);
                    setHoveredId(null);
                  }}
                  className={`relative pb-1.5 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors duration-200
                    ${
                      isActive
                        ? "text-[var(--portfolio-text)]"
                        : "text-[var(--portfolio-muted)] hover:text-[var(--portfolio-text)]"
                    } ${isDarkDev ? "" : ""}`}
                >
                  {cat}
                  {isActive && (
                    <motion.span
                      layoutId="skill-tab-indicator"
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[var(--portfolio-accent)]"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 34,
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </FadeInSection>

        {/* Constellation field */}
        <FadeInSection delay={0.15} className="relative z-10">
          <div
            className="skill-field"
            role="group"
            aria-label={`${activeCategory} skills constellation`}
          >
            {/* Coordinate grid — decorative */}
            <div className="skill-grid" aria-hidden="true" />

            {/* Category connectors — desktop only */}
            <svg
              className="skill-links"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {polylines.map((points, i) => (
                <polyline
                  key={i}
                  points={points}
                  fill="none"
                  stroke="var(--portfolio-border-strong)"
                  strokeWidth="0.5"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </svg>

            {/* Belt labels */}
            {activeCategory === "All" &&
              BELT_ORDER.map((cat) =>
                nodes.some((n) => n.skill.category === cat) ? (
                  <span
                    key={cat}
                    className="skill-belt-label"
                    style={{ left: `${BELT_X[cat]}%` }}
                    aria-hidden="true"
                  >
                    {cat}
                  </span>
                ) : null,
              )}

            {/* Nodes */}
            {nodes.map((node) => (
              <SkillNode
                key={node.skill.id || `${node.skill.name}-${node.skill.category}`}
                node={node}
                isActive={(pinnedId || hoveredId) === node.skill.id}
                isPinned={pinnedId === node.skill.id}
                onHover={setHoveredId}
                onPin={handlePin}
              />
            ))}
          </div>

          {/* Specimen readout */}
          <SpecimenReadout skill={activeSkill} projects={projects} />
        </FadeInSection>

        {filtered.length === 0 && (
          <p className="text-center text-[var(--portfolio-muted)] py-16">
            No skills in this category.
          </p>
        )}
      </div>
    </section>
  );
}
