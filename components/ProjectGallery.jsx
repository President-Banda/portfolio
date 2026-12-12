'use client';

import publicAsset from "./publicAsset";
import Image from "next/image";
import { useId, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import styles from "./ProjectGallery.module.css";

function trackCardPointer(event) {
  if (event.pointerType !== "mouse") return;
  const stage = event.currentTarget;
  const bounds = stage.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  stage.style.setProperty("--tilt-x", `${(0.5 - y) * 6}deg`);
  stage.style.setProperty("--tilt-y", `${(x - 0.5) * 6}deg`);
  stage.style.setProperty("--spotlight-x", `${x * 100}%`);
  stage.style.setProperty("--spotlight-y", `${y * 100}%`);
}

export default function ProjectGallery({ name, images }) {
  const dialog = useRef(null);
  const headingId = useId();
  const [active, setActive] = useState(0);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [actualSize, setActualSize] = useState(false);
  const reduceMotion = useReducedMotion();
  const image = images[active];
  const src = `/images/${image.file}`;
  const position = `${active + 1} of ${images.length}`;

  function openViewer(index) {
    setActive(index);
    // A wide dashboard fitted to a phone would be almost the same size as its preview.
    setActualSize(window.matchMedia("(max-width: 600px)").matches && images[index].width > window.innerWidth);
    setViewerOpen(true);
    dialog.current.showModal();
  }

  function step(direction) {
    setActive(index => (index + direction + images.length) % images.length);
  }

  return (
    <>
      <div className={styles.grid} role="group" aria-label={`${name} screenshots`}>
        {images.map((tile, index) => (
          <div key={tile.file} className={styles.stage} onPointerMove={reduceMotion ? undefined : trackCardPointer}>
            <button type="button" aria-haspopup="dialog" aria-label={`Enlarge ${name}: ${tile.caption}`}
              className={styles.card} onClick={() => openViewer(index)}>
              <span className={styles.imageFrame}>
                <Image src={publicAsset(`/images/${tile.file}`)} alt="" fill
                  sizes="(min-width: 768px) calc((100vw - 10rem) / 2), 95vw" className="object-contain" />
              </span>
              <span className={styles.caption}>{tile.caption}<span aria-hidden="true">↗</span></span>
            </button>
          </div>
        ))}
      </div>

      <dialog ref={dialog} aria-labelledby={headingId}
        className={styles.viewer}
        onClose={() => { setViewerOpen(false); setActualSize(false); }}
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}
        onKeyDown={event => {
          if (actualSize && event.target.dataset.pan !== undefined) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            step(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <div className={styles.viewerLayout}>
          <header className={styles.viewerBar}>
            <h3 id={headingId} className="font-display font-bold">{name}</h3>
            <button type="button" autoFocus className="panel-control" onClick={() => dialog.current.close()}>Close</button>
          </header>
          {viewerOpen && (
            <div key={image.file} className={styles.viewport} data-zoomed={actualSize} data-pan=""
              tabIndex={actualSize ? 0 : undefined} role="region" aria-label={`${image.caption}, ${actualSize ? "actual size, scroll to explore" : "fit to screen"}`}>
              <Image src={publicAsset(src)} alt={`${name}: ${image.caption}`} width={image.width} height={image.height} unoptimized />
            </div>
          )}
          <footer className={styles.viewerBar}>
            <span aria-live="polite" className={styles.viewerCaption}>{image.caption} · {position}</span>
            <div className={styles.viewerActions}>
              <button type="button" className="panel-control" onClick={() => setActualSize(value => !value)}>
                {actualSize ? "Fit to screen" : "Actual size"}
              </button>
              <button type="button" className="panel-control" onClick={() => step(-1)}>Previous</button>
              <button type="button" className="panel-control" onClick={() => step(1)}>Next</button>
            </div>
          </footer>
        </div>
      </dialog>
    </>
  );
}
