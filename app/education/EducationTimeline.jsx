'use client';

import publicAsset from "../../components/publicAsset";
import Image from "next/image";
import Link from "next/link";
import { useInView } from "framer-motion";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import TracingBeam from "../../components/TracingBeam";
import { certificationCategories, credlyProfile, educationTimeline } from "./credentials";
import styles from "./EducationTimeline.module.css";

const rainBeams = [
  ["33%", "0.2s", "2.8s"],
  ["51%", "0.95s", "3.45s"],
  ["64%", "0.5s", "3.1s"],
  ["74%", "1.1s", "2.65s"],
  ["86%", "0.35s", "3.6s"],
  ["95%", "0.75s", "3s"],
];

const providers = {
  "Amazon Web Services": ["AWS", "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200"],
  "The Linux Foundation": ["LF", "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200"],
  Andela: ["ALC", "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200"],
  Udacity: ["UD", "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"],
  freeCodeCamp: ["FC", "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"],
  HackerRank: ["HR", "bg-lime-100 text-lime-800 dark:bg-lime-900 dark:text-lime-200"],
  KodeKloud: ["KK", "bg-sky-100 text-sky-800 dark:bg-sky-900 dark:text-sky-200"],
};

const credentialLevels = {
  Foundational: "bg-sky-100 text-sky-800 dark:bg-sky-900 dark:text-sky-200",
  Intermediate: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
  Advanced: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  Champion: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
};

const getYear = entry => entry.year ?? (entry.issued ?? entry.completed).slice(-4);

function CredentialCount({ count }) {
  const digits = String(count).padStart(2, "0");

  return (
    <output className="shrink-0 text-center">
      <span className="sr-only">{count} education entries shown</span>
      <span aria-hidden="true" className="flex gap-0.5 font-display text-2xl font-extrabold sm:text-3xl">
        {Array.from(digits, (digit, index) => (
          <span key={`${index}-${digit}`} className={styles.digit}>{digit}</span>
        ))}
      </span>
      <span aria-hidden="true" className="text-xs font-semibold text-rose-900 dark:text-sakura">Shown</span>
    </output>
  );
}

function groupByInstitution(entries) {
  const institutions = new Map();
  for (const entry of entries) {
    if (!institutions.has(entry.institution)) institutions.set(entry.institution, []);
    institutions.get(entry.institution).push(entry);
  }
  return Array.from(institutions);
}

function getYearBranches(visibleEntries) {
  const years = Array.from(new Set(visibleEntries.map(getYear)));
  return years.map((year, yearIndex) => {
    const institutions = groupByInstitution(visibleEntries.filter(entry => getYear(entry) === year));
    const branches = institutions.map(([institution, entries], index) => ({
      institution,
      entries,
      isLeft: (institutions.length === 1 ? yearIndex : index) % 2 === 0,
    }));
    return { year, branches };
  });
}

function selectFlipTitles() {
  const branches = getYearBranches(educationTimeline).flatMap(({ branches }) => branches);
  const candidates = branches.flatMap(({ entries, isLeft }) => entries
    .filter(entry => entry.category !== "education")
    .map(({ title }) => ({ title, isLeft, order: Math.random() })));
  candidates.sort((a, b) => a.order - b.order);

  const left = candidates.filter(({ isLeft }) => isLeft).slice(0, 13);
  const right = candidates.filter(({ isLeft }) => !isLeft).slice(0, 7);
  const titles = new Set([...left, ...right].map(({ title }) => title));
  candidates.forEach(({ title }) => {
    if (titles.size < 20) titles.add(title);
  });
  return titles;
}

function TimelineCard({ entry, flipTitle }) {
  const badge = entry.badgeEmoji ?? (entry.highlight ? "🎓" : null);
  const [failedImage, setFailedImage] = useState(null);
  const showImage = entry.badgeImage && failedImage !== entry.badgeImage;
  const credentialLinkLabel = entry.credentialLinkLabel ?? "View Credential";
  const date = entry.issued ?? entry.completed;

  return (
    <article className={`${styles.card} relative rounded-lg border bg-white/80 px-2.5 py-2 transition-colors hover:border-red-700 dark:bg-slate-900/80 ${entry.highlight ? "border-red-700" : "border-sakura-light dark:border-slate-700"}`}>
      <div className="flex items-start gap-2">
        {(entry.badgeImage || badge) && (
          <div aria-hidden="true" className={`grid h-9 w-9 shrink-0 place-items-center rounded-md p-0.5 sm:h-10 sm:w-10 ${showImage ? "bg-white dark:bg-slate-300" : "bg-rose-50 text-rose-900 dark:bg-[var(--night-wash)] dark:text-sakura"}`}>
            {showImage ? (
              <Image
                src={publicAsset(entry.badgeImage)}
                alt=""
                width={56}
                height={56}
                className="h-full w-full object-contain"
                onError={() => setFailedImage(entry.badgeImage)}
                unoptimized
              />
            ) : (
              <span className={badge ? "text-lg" : "text-xs font-bold"}>{badge ?? providers[entry.institution]?.[0] ?? "✦"}</span>
            )}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-x-2 gap-y-0.5">
            <h5
              data-flip-title={flipTitle ? entry.title : undefined}
              className={`w-full min-w-0 text-sm font-bold leading-tight sm:w-auto sm:flex-1 ${entry.highlight ? "text-red-700 dark:text-sakura" : "text-slate-900 dark:text-white"}`}
            >
              {flipTitle ? entry.title.split(" ").map((word, index) => (
                <Fragment key={index}>
                  {index > 0 && " "}
                  <span className={styles.titleWord} style={{ "--word-index": index }}>{word}</span>
                </Fragment>
              )) : entry.title}
            </h5>
            {entry.credentialUrl && (
              <Link
                href={entry.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${credentialLinkLabel} for ${entry.title}`}
                className="order-first ml-auto shrink-0 whitespace-nowrap rounded-sm text-xs font-bold leading-4 text-red-700 underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-700 sm:order-last dark:text-sakura"
              >
                {credentialLinkLabel}
              </Link>
            )}
          </div>
          {entry.detail && <p className="mt-0.5 text-xs leading-snug text-slate-600 dark:text-slate-300">{entry.detail}</p>}
          {date && (
            <dl className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs leading-tight">
              <div className="flex gap-1">
                <dt className="text-slate-600 dark:text-slate-400">{entry.issued ? "Issued" : "Completed"}</dt>
                <dd className="font-semibold text-slate-800 dark:text-slate-200">{date}</dd>
              </div>
              {entry.expires && (
                <div className="flex gap-1">
                  <dt className="text-slate-600 dark:text-slate-400">Expires</dt>
                  <dd className="font-semibold text-slate-800 dark:text-slate-200">{entry.expires}</dd>
                </div>
              )}
              {entry.level && (
                <div>
                  <dt className="sr-only">Level</dt>
                  <dd className={`rounded-full px-1.5 py-0.5 font-semibold ${credentialLevels[entry.level]}`}>{entry.level}</dd>
                </div>
              )}
            </dl>
          )}
        </div>
      </div>
    </article>
  );
}

function ProviderBranch({ institution, entries, isLeft, flipTitles }) {
  const [label, color] = providers[institution] ?? [null, "tech-pill bg-sakura text-slate-900"];

  return (
    <div className={`min-w-0 ${isLeft ? "lg:col-start-1 lg:[--branch-origin:right] lg:[--card-glow-direction:to_left] lg:[--stem-left:auto] lg:[--stem-right:-2px]" : "lg:col-start-3"}`}>
      <div className={`relative flex ${isLeft ? "lg:justify-end" : ""}`}>
        <span aria-hidden="true" className={`${styles.connector} absolute right-full top-1/2 h-0.5 w-5 -translate-y-1/2 bg-rose-300 lg:w-6 dark:bg-rose-800 ${isLeft ? "lg:left-full lg:right-auto" : ""}`}>
          <span className={`${styles.node} absolute left-0 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-red-700 dark:border-dark-color ${isLeft ? "lg:left-full" : ""}`} />
        </span>
        <h4 className={`relative rounded-full px-2.5 py-1 text-xs font-bold font-display ${color}`}>
          {label && `${label} · `}{institution}
        </h4>
      </div>
      <ul
        className={`${styles.stem} relative ml-2.5 space-y-1.5 border-l-2 border-rose-300 pl-3 pt-1.5 dark:border-rose-800 ${isLeft ? "lg:ml-0 lg:mr-2.5 lg:border-l-0 lg:border-r-2 lg:pl-0 lg:pr-3" : ""}`}
        style={{ "--stem-steps": entries.length - 1 }}
      >
        {entries.map((entry, index) => (
          <li key={entry.title} className={`${styles.leaf} relative`} style={{ "--card-index": index }}>
            <span aria-hidden="true" className={`${styles.connector} absolute right-full top-1/2 h-0.5 w-3.5 -translate-y-1/2 bg-rose-300 dark:bg-rose-800 ${isLeft ? "lg:left-full lg:right-auto" : ""}`}>
              <span className={`${styles.node} absolute left-0 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-500 ${isLeft ? "lg:left-full" : ""}`} />
            </span>
            <TimelineCard entry={entry} flipTitle={flipTitles.has(entry.title)} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function EducationTimeline() {
  const [category, setCategory] = useState("all");
  const [rainPaused, setRainPaused] = useState(false);
  const header = useRef(null);
  const headerVisible = useInView(header);
  const [flipTitles, setFlipTitles] = useState(() => new Set());
  const tree = useRef(null);
  const landing = useRef(null);
  const seenTitles = useRef(new Set());
  const yearMarkers = useRef([]);
  const beamTip = useRef(-Infinity);
  const visibleEntries = category === "all"
    ? educationTimeline
    : educationTimeline.filter(entry => entry.category === category);
  const years = getYearBranches(visibleEntries);

  const lightBranches = useCallback(tip => {
    beamTip.current = tip;
    for (const { group, position } of yearMarkers.current) {
      group.toggleAttribute("data-traced", tip >= position);
    }
  }, []);

  const traceTree = useCallback((tip, hasLanded) => {
    lightBranches(tip);
    landing.current?.toggleAttribute("data-landed", hasLanded);
  }, [lightBranches]);

  useEffect(() => {
    const groups = Array.from(tree.current.children).filter(group => group.hasAttribute("data-timeline-year"));
    const measure = () => {
      yearMarkers.current = groups.map(group => {
        const heading = group.firstElementChild;
        return { group, position: group.offsetTop + heading.offsetTop + heading.offsetHeight / 2 };
      });
      lightBranches(beamTip.current);
    };

    const observer = new ResizeObserver(measure);
    groups.forEach(group => observer.observe(group));
    observer.observe(tree.current);
    measure();
    return () => observer.disconnect();
  }, [category, lightBranches]);

  useEffect(() => {
    setFlipTitles(selectFlipTitles());
  }, []);

  useEffect(() => {
    const seen = seenTitles.current;
    const observer = new IntersectionObserver(entries => {
      for (const { intersectionRatio, target } of entries) {
        if (intersectionRatio < 0.6) continue;
        seen.add(target.dataset.flipTitle);
        target.dataset.flipped = "true";
        observer.unobserve(target);
      }
    }, { threshold: 0.6 });

    for (const title of tree.current.querySelectorAll("[data-flip-title]")) {
      if (!seen.has(title.dataset.flipTitle)) observer.observe(title);
    }
    return () => observer.disconnect();
  }, [category, flipTitles]);

  return (
    <section id="certifications" aria-labelledby="certifications-heading" className="portfolio-panel col-span-4 m-2 scroll-mt-24 rounded-lg border border-sakura-light p-3 sm:p-4 md:col-span-3 md:col-start-2 md:p-6">
      <header ref={header} className={`${styles.header} relative isolate mb-5 overflow-hidden rounded-xl border border-rose-200 p-3 sm:p-4 dark:border-rose-900`}>
        <div aria-hidden="true" className={styles.lines} />
        <div aria-hidden="true" className={styles.rain} data-paused={rainPaused || !headerVisible}>
          {rainBeams.map(([column, delay, duration]) => (
            <span key={column} className={styles.beam} style={{ "--column": column, "--delay": delay, "--duration": duration }} />
          ))}
        </div>

        <div className="relative">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div>
              <h2 id="certifications-heading" className="mb-2 text-2xl font-extrabold leading-tight font-display sm:text-3xl">
                Academic &amp; Certification <span className="text-red-700 dark:text-sakura">Timeline</span>
              </h2>
              <hr className="w-10 border-t-4 border-red-700 dark:border-sakura" />
              <figure className="mt-3 max-w-[70ch] border-l-2 border-rose-300 pl-3 text-sm text-slate-700 dark:border-rose-700 dark:text-slate-300">
                <blockquote cite="https://www.biblegateway.com/passage/?search=1+Corinthians+3%3A6-8&amp;version=KJV" className="italic">
                  <p>I have planted, Apollos watered; but God gave the increase.
                    {" "}So then neither is he that planteth any thing, neither he that watereth; but God that giveth the increase.
                    {" "}Now he that planteth and he that watereth are one: and every man shall receive his own reward according to his own labour.</p>
                </blockquote>
                <figcaption className="mt-1 text-xs font-semibold text-rose-900 dark:text-sakura">1 Corinthians 3:6–8 (KJV)</figcaption>
              </figure>
            </div>
            <CredentialCount count={visibleEntries.length} />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div role="group" aria-label="Filter credentials" className="flex flex-wrap gap-2">
              {certificationCategories.map(option => (
                <button
                  key={option.id}
                  type="button"
                  aria-controls="education-tree"
                  aria-pressed={category === option.id}
                  onClick={() => setCategory(option.id)}
                  className={`panel-control rounded-full px-3 py-1.5 text-xs font-bold ${category === option.id ? "bg-red-700 text-white" : "bg-sakura-light text-slate-900 hover:bg-sakura"}`}
                >
                  {option.label} ({option.id === "all" ? educationTimeline.length : educationTimeline.filter(entry => entry.category === option.id).length})
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <Link href={credlyProfile} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-red-700 hover:underline dark:text-sakura">
                View Credly badges
              </Link>
              <button
                type="button"
                onClick={() => setRainPaused(paused => !paused)}
                className="rounded-full border border-rose-200 bg-white/60 px-2.5 py-1 text-xs font-bold text-rose-900 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-700 motion-reduce:hidden dark:border-rose-800 dark:bg-slate-900/60 dark:text-sakura dark:hover:bg-slate-900"
              >
                {rainPaused ? "Resume rain" : "Pause rain"}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div id="education-tree" ref={tree} className={`${styles.tree} relative space-y-5 pb-6`}>
        <TracingBeam straight onTrace={traceTree} className="bottom-0 left-3 top-3 w-3 -translate-x-1/2 lg:left-1/2" />
        {years.map(({ year, branches }) => (
          <div key={year} data-timeline-year={year} className={`${styles.year} relative`}>
            <h3 className="relative z-10 mb-2 flex items-center gap-2 font-extrabold font-display lg:justify-center">
              <span aria-hidden="true" className="grid h-6 w-6 place-items-center rounded-full bg-red-700 lg:hidden">
                <span className="h-2 w-2 rounded-full bg-white" />
              </span>
              <span className="text-red-700 dark:text-sakura lg:rounded-full lg:bg-red-700 lg:px-4 lg:py-1 lg:text-white lg:dark:text-white">{year}</span>
            </h3>
            <div className="ml-8 grid grid-cols-1 items-start gap-y-3 lg:ml-0 lg:grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)]">
              {branches.map(({ institution, entries, isLeft }) => (
                <ProviderBranch
                  key={institution}
                  institution={institution}
                  entries={entries}
                  isLeft={isLeft}
                  flipTitles={flipTitles}
                />
              ))}
            </div>
          </div>
        ))}
        <div ref={landing} aria-hidden="true" className={`${styles.impact} pointer-events-none absolute bottom-0 left-3 lg:left-1/2 lg:[--ripple-origin:-50%]`}>
          <span />
        </div>
      </div>
    </section>
  );
}
