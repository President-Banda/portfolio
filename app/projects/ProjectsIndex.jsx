'use client';

import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import ProjectGallery from "../../components/ProjectGallery";
import galleryStyles from "../../components/ProjectGallery.module.css";
import TechPills from "../../components/TechPills";
import { Projects as ProjectsIcon } from "../../components/_icons/projects";
import TracingBeam from "../../components/TracingBeam";
import styles from "./ProjectsIndex.module.css";

const groups = [
  { id: "galleries", label: "Galleries" },
  { id: "more", label: "More Projects" },
];

function initialSelection(projects, moreProjects) {
  return { group: "galleries", galleries: projects[0], more: moreProjects[0] };
}

function isRegularClick(event) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

function moveProjectSpotlight(event) {
  if (event.pointerType !== "mouse") return;
  const panel = event.currentTarget;
  const { left, top, width, height } = panel.getBoundingClientRect();
  panel.style.setProperty("--project-spotlight-x", `${(event.clientX - left) / width * 100}%`);
  panel.style.setProperty("--project-spotlight-y", `${(event.clientY - top) / height * 100}%`);
}

function resetProjectSpotlight(event) {
  event.currentTarget.style.removeProperty("--project-spotlight-x");
  event.currentTarget.style.removeProperty("--project-spotlight-y");
}

export default function ProjectsIndex({ projects, moreProjects }) {
  const [selection, setSelection] = useState(() => initialSelection(projects, moreProjects));
  const [indexOpen, setIndexOpen] = useState(false);
  const chooser = useRef(null);
  const reduceMotion = useReducedMotion();
  const detail = useRef(null);
  const scrollToDetails = useRef(false);
  const { group } = selection;
  const project = selection[group];
  const lists = { galleries: projects, more: moreProjects };

  useEffect(() => {
    function syncFromLocation() {
      const id = window.location.hash.slice(1);
      setIndexOpen(id === "more-projects" || id === "project-index");
      const galleryEntry = projects.find(item => item.id === id);
      const moreEntry = moreProjects.find(item => item.id === id);

      if (galleryEntry || moreEntry || id === "more-projects") {
        scrollToDetails.current = id !== "more-projects";
        const nextGroup = galleryEntry ? "galleries" : "more";
        setSelection(current => ({
          ...current,
          group: nextGroup,
          [nextGroup]: galleryEntry ?? moreEntry ?? current.more,
        }));
      } else if (!id || id === "reference-projects") {
        setSelection(initialSelection(projects, moreProjects));
      }
    }

    syncFromLocation();
    window.addEventListener("hashchange", syncFromLocation);
    return () => window.removeEventListener("hashchange", syncFromLocation);
  }, [projects, moreProjects]);

  useEffect(() => {
    if (scrollToDetails.current) {
      scrollToDetails.current = false;
      detail.current?.scrollIntoView({ block: "start" });
    }
  }, [selection]);

  function selectProject(nextGroup, nextProject, reveal = false) {
    const hash = `#${nextProject.id}`;
    if (window.location.hash !== hash) window.history.pushState(null, "", hash);
    scrollToDetails.current = reveal;
    setSelection(current => ({ ...current, group: nextGroup, [nextGroup]: nextProject }));
  }

  return (
    <>
      <nav id="project-index" aria-labelledby="project-index-heading" className={`${styles.index} scroll-mt-4`}>
        <div className={`${styles.masthead} flex flex-wrap items-center justify-between gap-x-4 gap-y-3 px-3 py-3 sm:px-4`}>
          <button ref={chooser} type="button" aria-expanded={indexOpen} aria-controls="project-index-links" onClick={() => setIndexOpen(!indexOpen)} className="flex items-center gap-2.5 rounded-lg text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--index-accent)]">
            <span aria-hidden="true" className={`${styles.crest} grid h-9 w-9 shrink-0 place-items-center rounded-lg text-xl`}>
              <ProjectsIcon />
            </span>
            <span id="project-index-heading" className="text-lg font-bold leading-tight font-display sm:text-xl">Choose project</span>
            <span aria-hidden="true" className={styles.chevron} />
          </button>
          <div className="grid w-full min-w-0 grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] gap-2 sm:flex sm:w-auto" role="group" aria-label="Project groups">
            {groups.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={group === id}
                aria-controls="project-index-links project-detail"
                onClick={() => {
                  if (group !== id) selectProject(id, selection[id]);
                  setIndexOpen(true);
                }}
                className={`${styles.groupButton} flex min-h-[2.75rem] flex-wrap items-center justify-center gap-x-1 px-2 py-1.5 text-sm font-bold leading-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--index-accent)] sm:px-3`}
              >
                <span>{label}</span>{" "}
                <span className={`${styles.count} shrink-0 text-xs`}>({lists[id].length})</span>
              </button>
            ))}
          </div>
        </div>

        <ul id="project-index-links" hidden={!indexOpen} className={`${indexOpen ? "grid" : "hidden"} grid-cols-2 gap-1.5 p-2.5 sm:grid-cols-3 sm:gap-2 sm:p-3 lg:grid-cols-4`}>
          {lists[group].map(item => (
            <li key={item.id} className="min-w-0">
              <a
                href={`#${item.id}`}
                aria-current={project.id === item.id ? "true" : undefined}
                onClick={event => {
                  if (!isRegularClick(event)) return;
                  event.preventDefault();
                  setIndexOpen(false);
                  chooser.current?.focus({ preventScroll: true });
                  selectProject(group, item, window.matchMedia("(max-width: 767px)").matches);
                }}
                className={`${styles.entry} flex h-full min-h-[2.75rem] min-w-0 items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-semibold leading-snug focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--index-accent)] sm:min-h-[2.5rem] sm:px-2.5`}
              >
                <span className="min-w-0 flex-1">{item.name}</span>
                <span aria-hidden="true" className={`${styles.entryMark} shrink-0 text-xs leading-none`}>
                  {project.id === item.id ? "✦" : "›"}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div id="project-detail" className="relative mt-4 pb-2">
        <TracingBeam className="inset-y-2 -left-2 w-2 sm:-left-4 sm:w-3" />
        <article
          id={project.id}
          ref={detail}
          aria-labelledby="selected-project-heading"
          onPointerMove={reduceMotion ? undefined : moveProjectSpotlight}
          onPointerLeave={resetProjectSpotlight}
          className={`${galleryStyles.projectPanel} min-w-0 scroll-mt-4`}
        >
          <header className={`${galleryStyles.projectHeader} mb-2`}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h2 id="selected-project-heading" aria-live="polite" className="text-xl font-bold text-slate-900 font-display sm:text-2xl dark:text-white">
                {project.name}
              </h2>
              {project.images && (
                <span className="text-xs font-bold text-rose-800 dark:text-sakura">
                  {project.images.length} screenshots
                </span>
              )}
            </div>
          </header>
          {project.images && (
            <ProjectGallery key={project.id} name={project.name} images={project.images} />
          )}
          <div className={`${galleryStyles.projectHeader} mt-4 space-y-2`}>
            <p className="max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.description}
            </p>
            {project.tags && <TechPills tags={project.tags} />}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              {project.year && (
                <span className="text-xs font-bold text-rose-800 dark:text-sakura">{project.year}</span>
              )}
              {project.link && (
                <Link
                  href={project.link}
                  target={project.link.startsWith("https://") ? "_blank" : undefined}
                  rel={project.link.startsWith("https://") ? "noopener noreferrer" : undefined}
                  className="panel-control inline-flex min-h-9 items-center rounded-lg border border-sakura bg-sakura-light px-3 text-sm font-bold text-slate-900 hover:bg-sakura focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
                >
                  {project.linkLabel ?? "View Project"}
                </Link>
              )}
              <a href="#project-index" className="inline-flex min-h-9 items-center text-sm font-bold text-red-700 underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-700 md:hidden dark:text-sakura">
                Project index <span aria-hidden="true" className="ml-1">&uarr;</span>
              </a>
            </div>
          </div>
        </article>
      </div>
    </>
  );
}
