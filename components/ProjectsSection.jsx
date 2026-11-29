"use client";

// ─── components/ProjectsSection.jsx ────────────────────────────────────────
// Editorial Monograph: asymmetric 12-col grid, ghost index numerals,
// chromeless cards. FLIP modal + layoutIds preserved.

import { useEffect, useRef, useState, forwardRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { Github, ExternalLink, X, ArrowUpRight } from "lucide-react";
import FadeInSection from "./FadeInSection";
import { useApp } from "../lib/AppContext";

/**
 * Shared animation configuration (preserved).
 */
const sharedLayoutTransition = {
  type: "spring",
  stiffness: 220,
  damping: 30,
  mass: 0.9,
};

/**
 * ProjectCard — editorial card: image + ghost index + display title + meta.
 * layoutIds preserved for the shared-layout modal animation.
 */
const ProjectCard = forwardRef(function ProjectCard({ project, index, onOpen, className = "" }, ref) {
  const ghostIndex = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      ref={ref}
      layout
      layoutId={`project-card-${project.id}`}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 16 }}
      transition={{
        opacity: { duration: 0.3, delay: index * 0.05, ease: "easeOut" },
        y: { duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] },
        layout: sharedLayoutTransition,
      }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
      onClick={() => onOpen(project)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen(project);
        }
      }}
      role="button"
      tabIndex={0}
      data-project-card={project.id}
      className={`project-card group cursor-pointer flex h-full flex-col ${className}`}
      aria-label={`Open ${project.title} project details`}
    >
      {/* ── Media — shared layoutId with modal ─────────────────────── */}
      <motion.div
        layoutId={`project-image-${project.id}`}
        transition={sharedLayoutTransition}
        className={`project-media h-52 sm:h-60 relative overflow-hidden ${
          project.gradient ? `bg-gradient-to-br ${project.gradient}` : "bg-[var(--portfolio-card)]"
        }`}
      >
        {project.image && (
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        )}

        {/* Ghost index numeral — signature hover drift */}
        <span className="ghost-index" aria-hidden="true">
          {ghostIndex}
        </span>

        {/* Featured marker — mono chip */}
        {project.featured && (
          <span className="absolute bottom-3 left-3 z-10 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.18em] bg-[var(--portfolio-accent)] text-white">
            Featured
          </span>
        )}

        {/* Index + arrow meta, top-right */}
        <span className="absolute top-3 right-3 z-10 font-mono text-[10px] tracking-[0.18em] text-white/80 mix-blend-difference">
          {ghostIndex}
        </span>
      </motion.div>

      {/* ── Card body — chromeless editorial ───────────────────────── */}
      <div className="pt-4 pb-2 flex items-start justify-between gap-4 border-b border-[var(--portfolio-border)] group-hover:border-[var(--portfolio-border-strong)] transition-colors duration-300">
        <div className="min-w-0">
          <motion.h3
            layoutId={`project-title-${project.id}`}
            transition={sharedLayoutTransition}
            className="project-title font-display text-xl sm:text-2xl font-medium text-[var(--portfolio-text)] leading-tight"
          >
            {project.title}
          </motion.h3>
          <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--portfolio-muted)]">
            {project.tech.length} technologies · Case study
          </p>
        </div>
        <ArrowUpRight
          size={18}
          className="flex-shrink-0 mt-1 text-[var(--portfolio-muted)] group-hover:text-[var(--portfolio-accent)] transition-colors duration-300"
          aria-hidden="true"
        />
      </div>

      {/* Case-study tab — slides in on hover/focus */}
      <span className="card-tab" aria-hidden="true">
        Case Study
        <ArrowUpRight size={11} />
      </span>
    </motion.article>
  );
});

/**
 * ProjectModal — expanded view. All layoutIds, Escape handling,
 * scroll-lock and content staging preserved; chrome restyled.
 */
function ProjectModal({ project, onClose }) {
  const [isContentReady, setIsContentReady] = useState(false);
  const modalRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  // Focus management: move focus into the modal on open and trap Tab
  // within it so keyboard users can't reach the background page.
  useEffect(() => {
    if (!project) return undefined;

    const el = modalRef.current;
    if (!el) return undefined;

    const getFocusables = () =>
      [...el.querySelectorAll("a[href], button:not([disabled])")].filter(
        (node) => node.offsetParent !== null,
      );

    const items = getFocusables();
    (items[0] ?? el).focus();

    const handleTab = (event) => {
      if (event.key !== "Tab") return;
      const focusables = getFocusables();
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    el.addEventListener("keydown", handleTab);
    return () => el.removeEventListener("keydown", handleTab);
  }, [project]);

  useEffect(() => {
    if (!project) return undefined;

    setIsContentReady(false);

    const timer = window.setTimeout(() => {
      setIsContentReady(true);
    }, 180);

    return () => {
      window.clearTimeout(timer);
    };
  }, [project]);

  if (!project) {
    return null;
  }

  // Portal to body: ancestor sections carry animated `filter`/`transform`
  // (page.js sectionVariants), which would trap position:fixed inside them.
  return createPortal(
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 sm:p-6 pointer-events-none">
        <motion.div
          ref={modalRef}
          layoutId={`project-card-${project.id}`}
          transition={sharedLayoutTransition}
          onClick={(event) => event.stopPropagation()}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          className="pointer-events-auto relative w-full max-w-[880px] h-[100dvh] sm:h-auto sm:max-h-[90dvh] overflow-y-auto bg-[var(--portfolio-card)] border border-[var(--portfolio-border-strong)] outline-none"
          style={{ borderRadius: "2px", scrollbarWidth: "thin" }}
        >
          {/* Expanded image — shared layoutId */}
          <motion.div
            layoutId={`project-image-${project.id}`}
            transition={sharedLayoutTransition}
            className={`h-60 sm:h-80 relative overflow-hidden ${
              project.gradient ? `bg-gradient-to-br ${project.gradient}` : "bg-[var(--portfolio-bg)]"
            }`}
          >
            {project.image && (
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 640px) 100vw, 880px"
                className="object-cover"
              />
            )}

            <div className="absolute inset-0 bg-black/20" aria-hidden="true" />

            <motion.button
              type="button"
              aria-label="Close project details"
              onClick={onClose}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2, delay: 0.1, ease: "easeOut" }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              className="absolute top-4 right-4 z-20 h-10 w-10 flex items-center justify-center rounded-[2px] bg-black/50 text-white border border-white/15 hover:bg-black/70 transition-colors"
            >
              <X size={18} />
            </motion.button>

            {project.featured && (
              <motion.span
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 5 }}
                transition={{ duration: 0.3, delay: 0.12 }}
                className="absolute bottom-5 left-6 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] bg-[var(--portfolio-accent)] text-white"
              >
                Featured
              </motion.span>
            )}
          </motion.div>

          {/* Modal body */}
          <div className="p-6 sm:p-10">
            <motion.h3
              layoutId={`project-title-${project.id}`}
              transition={sharedLayoutTransition}
              className="font-display text-3xl sm:text-5xl font-medium text-[var(--portfolio-text)] leading-[1.05]"
            >
              {project.title}
            </motion.h3>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{
                opacity: isContentReady ? 1 : 0,
                y: isContentReady ? 0 : 18,
              }}
              exit={{
                opacity: 0,
                y: 12,
                transition: { duration: 0.18, ease: "easeIn" },
              }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7"
            >
              {/* Deck — standfirst in display italic */}
              {project.shortDesc && (
                <p className="dossier-deck">{project.shortDesc}</p>
              )}

              {/* Spec plate — mono definition list, existing data only */}
              <dl className="dossier-spec" aria-label="Project specification">
                <div>
                  <dt>Ref</dt>
                  <dd>PRJ-{String(project.id).padStart(2, "0")}</dd>
                </div>
                <div>
                  <dt>Stack</dt>
                  <dd>{project.tech.length} technologies</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>{project.featured ? "Featured" : "Selected work"}</dd>
                </div>
                <div>
                  <dt>Platform</dt>
                  <dd>Web application</dd>
                </div>
              </dl>

              {/* 01 — Overview */}
              <div className="dossier-block">
                <p className="dossier-label">
                  <span className="dossier-num" aria-hidden="true">01</span>
                  Overview
                </p>
                <p className="text-[var(--portfolio-muted)] leading-relaxed text-base sm:text-lg max-w-2xl">
                  {project.description}
                </p>
              </div>

              {/* 02 — Technical stack */}
              <div className="dossier-block">
                <p className="dossier-label">
                  <span className="dossier-num" aria-hidden="true">02</span>
                  Technical Stack
                  <span className="dossier-count">{project.tech.length}</span>
                </p>
                <ul className="dossier-tech">
                  {project.tech.map((tech, techIndex) => (
                    <li key={tech}>
                      <span className="dossier-tech-idx" aria-hidden="true">
                        {String(techIndex + 1).padStart(2, "0")}
                      </span>
                      <span className="dossier-tech-name">{tech}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 03 — Colophon links */}
              <div className="dossier-block dossier-colophon">
                <p className="dossier-label">
                  <span className="dossier-num" aria-hidden="true">03</span>
                  Colophon
                </p>
                <div className="flex flex-wrap gap-x-8 gap-y-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(event) => event.stopPropagation()}
                      className="dossier-link"
                      aria-label={`View source code for ${project.title}`}
                    >
                      <Github size={14} aria-hidden="true" />
                      Source Code
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(event) => event.stopPropagation()}
                      className="dossier-link"
                      aria-label={`Open live demo for ${project.title}`}
                    >
                      <ExternalLink size={14} aria-hidden="true" />
                      Live Demo
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </>,
    document.body,
  );
}

/**
 * Main Projects Section — filters, grid and modal logic preserved.
 */
export default function ProjectsSection({ projects = [] }) {
  const { template } = useApp();
  const isDarkDev = template === "dark-dev";

  const allTags = [
    "All",
    ...new Set(projects.flatMap((project) => project.tech)),
  ].slice(0, 9);

  const tagCounts = projects.reduce(
    (counts, project) => {
      project.tech.forEach((tech) => {
        counts[tech] = (counts[tech] || 0) + 1;
      });
      return counts;
    },
    { All: projects.length },
  );

  const [activeTag, setActiveTag] = useState("All");
  const [modalProject, setModalProject] = useState(null);

  const filtered =
    activeTag === "All"
      ? projects
      : projects.filter((project) => project.tech.includes(activeTag));

  const handleOpenProject = (project) => {
    setModalProject(project);
  };

  const handleCloseProject = () => {
    const closedId = modalProject?.id;
    setModalProject(null);
    if (closedId != null) {
      requestAnimationFrame(() => {
        document
          .querySelector(`article[data-project-card="${closedId}"]`)
          ?.focus();
      });
    }
  };

  return (
    <LayoutGroup id="portfolio-projects">
      <section id="projects" className="section-padding" aria-label="Projects">
        <div className="container-max relative">
          {/* Ghost numeral */}
          <span className="ghost-num" aria-hidden="true">
            03
          </span>

          {/* Section marker */}
          <FadeInSection>
            <div className="sec-marker relative z-10">
              <span className="sec-index">03</span>
              <h2 className="sec-title">Selected Work</h2>
              <span className="sec-rule" aria-hidden="true" />
              <span className="sec-sub">{projects.length} projects</span>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.05} className="relative z-10">
            <p className="mt-4 max-w-xl text-[var(--portfolio-muted)] text-base leading-relaxed -mt-6 mb-10">
              A selection of things I&apos;ve built — from side projects to
              production apps.
            </p>
          </FadeInSection>

          {/* ── Filters — mono text tabs ─────────────────────────────── */}
          <FadeInSection delay={0.1} className="relative z-10">
            <div
              className="flex flex-wrap items-center gap-x-6 gap-y-3 mb-12"
              role="group"
              aria-label="Filter projects by technology"
            >
              {allTags.map((tag) => {
                const isActive = activeTag === tag;

                return (
                  <motion.button
                    key={tag}
                    type="button"
                    onClick={() => setActiveTag(tag)}
                    whileTap={{ scale: 0.96 }}
                    aria-pressed={isActive}
                    className={`relative pb-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] transition-colors duration-200
                      ${
                        isActive
                          ? "text-[var(--portfolio-text)]"
                          : "text-[var(--portfolio-muted)] hover:text-[var(--portfolio-text)]"
                      }
                      ${isDarkDev ? "" : ""}
                    `}
                  >
                    {tag}
                    <span
                      className={`ml-1.5 text-[9px] ${
                        isActive
                          ? "text-[var(--portfolio-accent)]"
                          : "text-[var(--portfolio-muted)]"
                      }`}
                    >
                      {tagCounts[tag] || 0}
                    </span>
                    {isActive && (
                      <motion.span
                        layoutId="activeFilter"
                        transition={sharedLayoutTransition}
                        className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[var(--portfolio-accent)]"
                        aria-hidden="true"
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </FadeInSection>

          {/* ── Asymmetric editorial grid ────────────────────────────── */}
          <motion.div
            layout
            transition={{ layout: sharedLayoutTransition }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-12 relative z-10"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {filtered.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onOpen={handleOpenProject}
                  className={
                    project.featured ? "lg:col-span-7" : "lg:col-span-5"
                  }
                />
              ))}
            </AnimatePresence>
          </motion.div>

          {/* ── Empty state ──────────────────────────────────────────── */}
          {filtered.length === 0 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="text-center text-[var(--portfolio-muted)] py-20 text-lg relative z-10"
            >
              No projects found for &quot;{activeTag}&quot;.
            </motion.p>
          )}
        </div>

        {/* ── Expanded project (FLIP modal — logic preserved) ────────── */}
        <AnimatePresence initial={false} mode="sync">
          {modalProject && (
            <ProjectModal
              key={modalProject.id}
              project={modalProject}
              onClose={handleCloseProject}
            />
          )}
        </AnimatePresence>
      </section>
    </LayoutGroup>
  );
}
